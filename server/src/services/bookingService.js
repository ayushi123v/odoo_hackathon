import prisma from "../config/db.js";

export const checkBookingOverlap = async (
  assetId,
  startTime,
  endTime,
  excludeBookingId = null
) => {
  const where = {
    assetId,
    status: { in: ["UPCOMING", "ONGOING"] },
    
    AND: [
      { startTime: { lt: endTime } },   
      { endTime: { gt: startTime } },   
    ],
  };

  
  if (excludeBookingId) {
    where.id = { not: excludeBookingId };
  }

  const overlappingBooking = await prisma.booking.findFirst({
    where,
    include: {
      user: { select: { id: true, name: true } },
    },
  });

  return overlappingBooking;
};


export const getAssetBookingsInRange = async (assetId, from, to) => {
  return prisma.booking.findMany({
    where: {
      assetId,
      status: { in: ["UPCOMING", "ONGOING", "COMPLETED"] },
      OR: [
        { startTime: { gte: from, lte: to } },
        { endTime: { gte: from, lte: to } },
        { startTime: { lte: from }, endTime: { gte: to } },
      ],
    },
    include: {
      user: { select: { id: true, name: true } },
    },
    orderBy: { startTime: "asc" },
  });
};

export const syncBookingStatuses = async () => {
  const now = new Date();

  
  await prisma.booking.updateMany({
    where: {
      status: "UPCOMING",
      startTime: { lte: now },
      endTime: { gt: now },
    },
    data: { status: "ONGOING" },
  });

  
  await prisma.booking.updateMany({
    where: {
      status: { in: ["UPCOMING", "ONGOING"] },
      endTime: { lte: now },
    },
    data: { status: "COMPLETED" },
  });
};


export const getUpcomingBookingsForReminder = async (minutesBefore = 30) => {
  const now = new Date();
  const reminderWindow = new Date(now.getTime() + minutesBefore * 60 * 1000);

  return prisma.booking.findMany({
    where: {
      status: "UPCOMING",
      reminderSent: false,
      startTime: {
        gte: now,
        lte: reminderWindow,
      },
    },
    include: {
      user: { select: { id: true, name: true, email: true } },
      asset: { select: { id: true, assetTag: true, name: true } },
    },
  });
};