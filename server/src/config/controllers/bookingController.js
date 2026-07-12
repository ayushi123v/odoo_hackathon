



import prisma from "../config/db.js";
import { createError } from "../utils/createError.js";
import { logActivity } from "../utils/activityLogger.js";
import { sendNotification } from "../utils/notificationHelper.js";
import { checkBookingOverlap } from "../services/bookingService.js";
import {
  validateBooking,
  validateBookingAction,
} from "../validators/bookingValidators.js";





export const createBooking = async (req, res, next) => {
  try {
    const { error, value } = validateBooking(req.body);
    if (error) return next(createError(400, error.details[0].message));

    const { assetId, startTime, endTime, title, purpose } = value;

    const start = new Date(startTime);
    const end = new Date(endTime);

    
    if (start >= end) {
      return next(createError(400, "Start time must be before end time"));
    }

    if (start < new Date()) {
      return next(createError(400, "Cannot book a slot in the past"));
    }

    
    const asset = await prisma.asset.findUnique({
      where: { id: assetId },
      select: { id: true, assetTag: true, name: true, isBookable: true, status: true },
    });

    if (!asset) {
      return next(createError(404, "Asset not found"));
    }

    if (!asset.isBookable) {
      return next(createError(400, "This asset is not available for booking"));
    }

    if (["LOST", "RETIRED", "DISPOSED", "UNDER_MAINTENANCE"].includes(asset.status)) {
      return next(
        createError(400, `Asset is not available for booking. Status: ${asset.status}`)
      );
    }

    
    const overlap = await checkBookingOverlap(assetId, start, end, null);

    if (overlap) {
      return next(
        createError(409, "Time slot conflicts with an existing booking", {
          conflictingBooking: {
            id: overlap.id,
            startTime: overlap.startTime,
            endTime: overlap.endTime,
            bookedBy: overlap.user?.name,
          },
          message: "Please choose a different time slot",
        })
      );
    }

    
    const booking = await prisma.booking.create({
      data: {
        assetId,
        userId: req.user.id,
        startTime: start,
        endTime: end,
        title: title ?? null,
        purpose: purpose ?? null,
        status: "UPCOMING",
      },
      include: {
        asset: { select: { id: true, assetTag: true, name: true } },
        user: { select: { id: true, name: true, email: true } },
      },
    });

    
    if (asset.status === "AVAILABLE") {
      await prisma.asset.update({
        where: { id: assetId },
        data: { status: "RESERVED" },
      });
    }

    await sendNotification({
      userId: req.user.id,
      type: "BOOKING_CONFIRMED",
      title: "Booking Confirmed",
      message: `Your booking for ${asset.name} from ${start.toLocaleString()} to ${end.toLocaleString()} is confirmed`,
      metadata: { bookingId: booking.id, assetId },
    });

    await logActivity({
      userId: req.user.id,
      action: "BOOK",
      entity: "Booking",
      entityId: booking.id,
      description: `Booked ${asset.assetTag} from ${start.toISOString()} to ${end.toISOString()}`,
      ipAddress: req.ip,
    });

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: { booking },
    });
  } catch (error) {
    next(error);
  }
};





export const getBookings = async (req, res, next) => {
  try {
    const { assetId, status, from, to, page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    let where = {};

    
    if (req.user.role === "EMPLOYEE") {
      where.userId = req.user.id;
    }

    if (assetId) where.assetId = assetId;
    if (status) where.status = status;

    if (from || to) {
      where.startTime = {
        ...(from && { gte: new Date(from) }),
        ...(to && { lte: new Date(to) }),
      };
    }

    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        include: {
          asset: { select: { id: true, assetTag: true, name: true } },
          user: { select: { id: true, name: true, email: true } },
        },
        orderBy: { startTime: "asc" },
        skip,
        take: parseInt(limit),
      }),
      prisma.booking.count({ where }),
    ]);

    res.status(200).json({
      success: true,
      data: {
        bookings,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};





export const getAssetCalendar = async (req, res, next) => {
  try {
    const { assetId } = req.params;
    const { from, to } = req.query;

    const where = {
      assetId,
      status: { in: ["UPCOMING", "ONGOING"] },
    };

    if (from || to) {
      where.startTime = {
        ...(from && { gte: new Date(from) }),
        ...(to && { lte: new Date(to) }),
      };
    }

    const bookings = await prisma.booking.findMany({
      where,
      select: {
        id: true,
        startTime: true,
        endTime: true,
        title: true,
        status: true,
        user: { select: { id: true, name: true } },
      },
      orderBy: { startTime: "asc" },
    });

    res.status(200).json({
      success: true,
      data: { bookings },
    });
  } catch (error) {
    next(error);
  }
};





export const cancelBooking = async (req, res, next) => {
  try {
    const { bookingId } = req.params;
    const { cancelReason } = req.body;

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        asset: { select: { id: true, assetTag: true, name: true, status: true } },
      },
    });

    if (!booking) {
      return next(createError(404, "Booking not found"));
    }

    
    if (
      req.user.role === "EMPLOYEE" &&
      booking.userId !== req.user.id
    ) {
      return next(createError(403, "You can only cancel your own bookings"));
    }

    if (!["UPCOMING", "ONGOING"].includes(booking.status)) {
      return next(createError(400, `Cannot cancel a booking with status: ${booking.status}`));
    }

    await prisma.booking.update({
      where: { id: bookingId },
      data: {
        status: "CANCELLED",
        cancelledAt: new Date(),
        cancelReason: cancelReason ?? null,
      },
    });

    
    const otherBookings = await prisma.booking.count({
      where: {
        assetId: booking.assetId,
        status: { in: ["UPCOMING", "ONGOING"] },
        id: { not: bookingId },
      },
    });

    if (otherBookings === 0 && booking.asset.status === "RESERVED") {
      await prisma.asset.update({
        where: { id: booking.assetId },
        data: { status: "AVAILABLE" },
      });
    }

    await sendNotification({
      userId: booking.userId,
      type: "BOOKING_CANCELLED",
      title: "Booking Cancelled",
      message: `Your booking for ${booking.asset.name} has been cancelled`,
      metadata: { bookingId, assetId: booking.assetId },
    });

    await logActivity({
      userId: req.user.id,
      action: "CANCEL",
      entity: "Booking",
      entityId: bookingId,
      description: `Booking for ${booking.asset.assetTag} cancelled`,
      ipAddress: req.ip,
    });

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
    });
  } catch (error) {
    next(error);
  }
};





export const rescheduleBooking = async (req, res, next) => {
  try {
    const { bookingId } = req.params;
    const { startTime, endTime } = req.body;

    const start = new Date(startTime);
    const end = new Date(endTime);

    if (start >= end) {
      return next(createError(400, "Start time must be before end time"));
    }

    if (start < new Date()) {
      return next(createError(400, "Cannot reschedule to a past time"));
    }

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
    });

    if (!booking) return next(createError(404, "Booking not found"));

    
    if (req.user.role === "EMPLOYEE" && booking.userId !== req.user.id) {
      return next(createError(403, "Access denied"));
    }

    if (booking.status !== "UPCOMING") {
      return next(createError(400, "Only upcoming bookings can be rescheduled"));
    }

    
    const overlap = await checkBookingOverlap(booking.assetId, start, end, bookingId);

    if (overlap) {
      return next(
        createError(409, "New time slot conflicts with an existing booking", {
          conflictingBooking: {
            id: overlap.id,
            startTime: overlap.startTime,
            endTime: overlap.endTime,
          },
        })
      );
    }

    const updated = await prisma.booking.update({
      where: { id: bookingId },
      data: { startTime: start, endTime: end },
    });

    res.status(200).json({
      success: true,
      message: "Booking rescheduled successfully",
      data: { booking: updated },
    });
  } catch (error) {
    next(error);
  }
};