import prisma from "../config/db.js";
import { createError } from "../utils/createError.js";
import { logActivity } from "../utils/activityLogger.js";
import { sendNotification } from "../utils/notificationHelper.js";
import { validateMaintenanceTransition } from "../services/maintenanceService.js";
import {
  validateMaintenanceRequest,
  validateMaintenanceAction,
} from "../validators/maintenanceValidators.js";

export const raiseMaintenanceRequest = async (req, res, next) => {
  try {
    const { error, value } = validateMaintenanceRequest(req.body);
    if (error) return next(createError(400, error.details[0].message));

    const { assetId, issueDescription, priority, photoUrl } = value;

    const asset = await prisma.asset.findUnique({
      where: { id: assetId },
      select: { id: true, assetTag: true, name: true, status: true },
    });

    if (!asset) return next(createError(404, "Asset not found"));

    if (["DISPOSED", "RETIRED"].includes(asset.status)) {
      return next(
        createError(400, `Cannot raise maintenance for a ${asset.status} asset`)
      );
    }

    const existing = await prisma.maintenanceRequest.findFirst({
      where: {
        assetId,
        status: {
          in: ["PENDING", "APPROVED", "TECHNICIAN_ASSIGNED", "IN_PROGRESS"],
        },
      },
    });

    if (existing) {
      return next(
        createError(409, "An active maintenance request already exists for this asset")
      );
    }

    const request = await prisma.maintenanceRequest.create({
      data: {
        assetId,
        requesterId: req.user.id,
        issueDescription,
        priority,
        photoUrl: photoUrl ?? null,
        status: "PENDING",
      },
      include: {
        asset: { select: { id: true, assetTag: true, name: true } },
        requester: { select: { id: true, name: true } },
      },
    });

    await logActivity({
      userId: req.user.id,
      action: "CREATE",
      entity: "MaintenanceRequest",
      entityId: request.id,
      description: `Maintenance request raised for ${asset.assetTag}: ${issueDescription.substring(0, 50)}`,
      ipAddress: req.ip,
    });

    res.status(201).json({
      success: true,
      message: "Maintenance request submitted successfully",
      data: { request },
    });
  } catch (error) {
    next(error);
  }
};

export const actionMaintenanceRequest = async (req, res, next) => {
  try {
    const { requestId } = req.params;
    const { error, value } = validateMaintenanceAction(req.body);
    if (error) return next(createError(400, error.details[0].message));

    const { action, technicianId, rejectionNote, resolutionNote, estimatedCost } = value;

    const request = await prisma.maintenanceRequest.findUnique({
      where: { id: requestId },
      include: {
        asset: { select: { id: true, assetTag: true, name: true, status: true } },
        requester: { select: { id: true, name: true } },
      },
    });

    if (!request) return next(createError(404, "Maintenance request not found"));

    const newStatus = validateMaintenanceTransition(request.status, action);

    const updateData = { status: newStatus };
    const now = new Date();

    switch (action) {
      case "APPROVE":
        updateData.approverId = req.user.id;
        updateData.approvedAt = now;
        break;
      case "REJECT":
        updateData.approverId = req.user.id;
        updateData.rejectionNote = rejectionNote;
        break;
      case "ASSIGN_TECHNICIAN":
        const tech = await prisma.user.findUnique({
          where: { id: technicianId },
          select: { id: true, name: true, status: true },
        });
        if (!tech || tech.status === "INACTIVE") {
          return next(createError(404, "Technician not found or inactive"));
        }
        updateData.technicianId = technicianId;
        break;
      case "START":
        updateData.startedAt = now;
        break;
      case "RESOLVE":
        updateData.resolutionNote = resolutionNote;
        updateData.resolvedAt = now;
        if (estimatedCost) updateData.estimatedCost = estimatedCost;
        break;
    }

    let assetStatusUpdate = null;

    if (action === "APPROVE") {
      assetStatusUpdate = "UNDER_MAINTENANCE";
    } else if (action === "RESOLVE") {
      assetStatusUpdate = "AVAILABLE";
    } else if (action === "REJECT" && request.asset.status === "UNDER_MAINTENANCE") {
      assetStatusUpdate = "AVAILABLE";
    }

    await prisma.$transaction(async (tx) => {
      await tx.maintenanceRequest.update({
        where: { id: requestId },
        data: updateData,
      });

      if (assetStatusUpdate) {
        await tx.asset.update({
          where: { id: request.assetId },
          data: { status: assetStatusUpdate },
        });
      }
    });

    const notificationMap = {
      APPROVE: {
        type: "MAINTENANCE_APPROVED",
        title: "Maintenance Request Approved",
        message: `Your maintenance request for ${request.asset.name} has been approved`,
      },
      REJECT: {
        type: "MAINTENANCE_REJECTED",
        title: "Maintenance Request Rejected",
        message: `Your maintenance request for ${request.asset.name} was rejected: ${rejectionNote}`,
      },
      RESOLVE: {
        type: "MAINTENANCE_RESOLVED",
        title: "Maintenance Completed",
        message: `Maintenance for ${request.asset.name} has been resolved`,
      },
    };

    if (notificationMap[action]) {
      await sendNotification({
        userId: request.requesterId,
        ...notificationMap[action],
        metadata: { requestId, assetId: request.assetId },
      });
    }

    await logActivity({
      userId: req.user.id,
      action: action === "APPROVE" ? "APPROVE" : action === "REJECT" ? "REJECT" : "UPDATE",
      entity: "MaintenanceRequest",
      entityId: requestId,
      description: `Maintenance request ${action} for ${request.asset.assetTag}`,
      ipAddress: req.ip,
    });

    res.status(200).json({
      success: true,
      message: `Maintenance request ${action.toLowerCase()}d successfully`,
      data: { newStatus },
    });
  } catch (error) {
    next(error);
  }
};

export const getMaintenanceRequests = async (req, res, next) => {
  try {
    const { status, priority, assetId, page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where = {};

    if (req.user.role === "EMPLOYEE") {
      where.requesterId = req.user.id;
    }

    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (assetId) where.assetId = assetId;

    const [requests, total] = await Promise.all([
      prisma.maintenanceRequest.findMany({
        where,
        include: {
          asset: { select: { id: true, assetTag: true, name: true } },
          requester: { select: { id: true, name: true } },
          approver: { select: { id: true, name: true } },
          technician: { select: { id: true, name: true } },
        },
        orderBy: { requestedAt: "desc" },
        skip,
        take: parseInt(limit),
      }),
      prisma.maintenanceRequest.count({ where }),
    ]);

    res.status(200).json({
      success: true,
      data: {
        requests,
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