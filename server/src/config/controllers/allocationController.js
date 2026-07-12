import prisma from "../config/db.js";
import { createError } from "../utils/createError.js";
import { logActivity } from "../utils/activityLogger.js";
import { sendNotification } from "../utils/notificationHelper.js";
import {
  validateAllocation,
  validateReturn,
  validateTransferAction,
} from "../validators/allocationValidators.js";

export const allocateAsset = async (req, res, next) => {
  try {
    const { error, value } = validateAllocation(req.body);
    if (error) return next(createError(400, error.details[0].message));

    const { assetId, userId, departmentId, expectedReturnDate, notes } = value;

    if (!userId && !departmentId) {
      return next(createError(400, "Must allocate to a user or a department"));
    }

    const asset = await prisma.asset.findUnique({
      where: { id: assetId },
      include: {
        allocations: {
          where: { status: "ACTIVE" },
          include: {
            user: { select: { id: true, name: true, email: true } },
            department: { select: { id: true, name: true } },
          },
        },
      },
    });

    if (!asset) {
      return next(createError(404, "Asset not found"));
    }

    if (asset.allocations.length > 0) {
      const holder = asset.allocations[0];
      return next(
        createError(409, "Asset is already allocated", {
          currentHolder: {
            type: holder.user ? "user" : "department",
            user: holder.user ?? null,
            department: holder.department ?? null,
            allocationId: holder.id,
          },
          suggestion: "Use a transfer request to reassign this asset",
        })
      );
    }

    const unallocatableStatuses = ["UNDER_MAINTENANCE", "LOST", "RETIRED", "DISPOSED"];
    if (unallocatableStatuses.includes(asset.status)) {
      return next(
        createError(400, `Asset cannot be allocated. Current status: ${asset.status}`)
      );
    }

    if (userId) {
      const targetUser = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, status: true },
      });
      if (!targetUser || targetUser.status === "INACTIVE") {
        return next(createError(404, "Target user not found or inactive"));
      }
    }

    if (departmentId) {
      const targetDept = await prisma.department.findUnique({
        where: { id: departmentId },
        select: { id: true, status: true },
      });
      if (!targetDept || targetDept.status === "INACTIVE") {
        return next(createError(404, "Target department not found or inactive"));
      }
    }

    const [allocation] = await prisma.$transaction([
      prisma.allocation.create({
        data: {
          assetId,
          userId: userId ?? null,
          departmentId: departmentId ?? null,
          expectedReturnDate: expectedReturnDate ? new Date(expectedReturnDate) : null,
          allocatedById: req.user.id,
          status: "ACTIVE",
        },
        include: {
          asset: { select: { id: true, assetTag: true, name: true } },
          user: { select: { id: true, name: true, email: true } },
          department: { select: { id: true, name: true } },
        },
      }),
      prisma.asset.update({
        where: { id: assetId },
        data: { status: "ALLOCATED" },
      }),
    ]);

    if (userId) {
      await sendNotification({
        userId,
        type: "ASSET_ASSIGNED",
        title: "Asset Assigned to You",
        message: `${asset.name} (${asset.assetTag}) has been allocated to you`,
        metadata: { assetId, allocationId: allocation.id },
      });
    }

    await logActivity({
      userId: req.user.id,
      action: "ALLOCATE",
      entity: "Allocation",
      entityId: allocation.id,
      description: `Asset ${asset.assetTag} allocated to ${userId ? `user ${userId}` : `department ${departmentId}`}`,
      metadata: { assetId, userId, departmentId },
      ipAddress: req.ip,
    });

    res.status(201).json({
      success: true,
      message: "Asset allocated successfully",
      data: { allocation },
    });
  } catch (error) {
    next(error);
  }
};

export const returnAsset = async (req, res, next) => {
  try {
    const { allocationId } = req.params;
    const { error, value } = validateReturn(req.body);
    if (error) return next(createError(400, error.details[0].message));

    const { conditionOnReturn, returnNotes } = value;

    const allocation = await prisma.allocation.findUnique({
      where: { id: allocationId },
      include: {
        asset: true,
        user: { select: { id: true, name: true } },
      },
    });

    if (!allocation) {
      return next(createError(404, "Allocation not found"));
    }

    if (allocation.status !== "ACTIVE" && allocation.status !== "OVERDUE") {
      return next(createError(400, "Allocation is not in an active state"));
    }

    const [updatedAllocation] = await prisma.$transaction([
      prisma.allocation.update({
        where: { id: allocationId },
        data: {
          status: "RETURNED",
          actualReturnDate: new Date(),
          conditionOnReturn,
          returnNotes: returnNotes ?? null,
          isOverdue: false,
        },
      }),
      prisma.asset.update({
        where: { id: allocation.assetId },
        data: {
          status: "AVAILABLE",
          condition: conditionOnReturn ?? allocation.asset.condition,
        },
      }),
    ]);

    if (allocation.userId) {
      await sendNotification({
        userId: allocation.userId,
        type: "ASSET_RETURNED",
        title: "Asset Return Confirmed",
        message: `${allocation.asset.name} (${allocation.asset.assetTag}) has been successfully returned`,
        metadata: { assetId: allocation.assetId, allocationId },
      });
    }

    await logActivity({
      userId: req.user.id,
      action: "RETURN",
      entity: "Allocation",
      entityId: allocationId,
      description: `Asset ${allocation.asset.assetTag} returned. Condition: ${conditionOnReturn}`,
      ipAddress: req.ip,
    });

    res.status(200).json({
      success: true,
      message: "Asset returned successfully",
      data: { allocation: updatedAllocation },
    });
  } catch (error) {
    next(error);
  }
};

export const createTransferRequest = async (req, res, next) => {
  try {
    const { allocationId } = req.params;
    const { reason } = req.body;

    const allocation = await prisma.allocation.findUnique({
      where: { id: allocationId },
      include: {
        asset: { select: { id: true, assetTag: true, name: true } },
        user: { select: { id: true, name: true } },
      },
    });

    if (!allocation || allocation.status !== "ACTIVE") {
      return next(createError(404, "Active allocation not found"));
    }

    const existingRequest = await prisma.transferRequest.findFirst({
      where: {
        allocationId,
        requesterId: req.user.id,
        status: "REQUESTED",
      },
    });

    if (existingRequest) {
      return next(createError(409, "A transfer request for this asset is already pending"));
    }

    const transferRequest = await prisma.transferRequest.create({
      data: {
        assetId: allocation.assetId,
        allocationId,
        requesterId: req.user.id,
        reason: reason ?? null,
        status: "REQUESTED",
      },
      include: {
        asset: { select: { id: true, assetTag: true, name: true } },
        requester: { select: { id: true, name: true, email: true } },
      },
    });

    await logActivity({
      userId: req.user.id,
      action: "TRANSFER",
      entity: "TransferRequest",
      entityId: transferRequest.id,
      description: `Transfer request raised for asset ${allocation.asset.assetTag}`,
      ipAddress: req.ip,
    });

    res.status(201).json({
      success: true,
      message: "Transfer request submitted successfully",
      data: { transferRequest },
    });
  } catch (error) {
    next(error);
  }
};

export const actionTransferRequest = async (req, res, next) => {
  try {
    const { requestId } = req.params;
    const { error, value } = validateTransferAction(req.body);
    if (error) return next(createError(400, error.details[0].message));

    const { action, rejectionNote } = value; // action: "APPROVE" | "REJECT"

    const transferRequest = await prisma.transferRequest.findUnique({
      where: { id: requestId },
      include: {
        allocation: true,
        asset: true,
        requester: { select: { id: true, name: true } },
      },
    });

    if (!transferRequest || transferRequest.status !== "REQUESTED") {
      return next(createError(404, "Pending transfer request not found"));
    }

    if (action === "REJECT") {
      await prisma.transferRequest.update({
        where: { id: requestId },
        data: {
          status: "REJECTED",
          approverId: req.user.id,
          rejectionNote: rejectionNote ?? null,
          resolvedAt: new Date(),
        },
      });

      await sendNotification({
        userId: transferRequest.requesterId,
        type: "TRANSFER_REJECTED",
        title: "Transfer Request Rejected",
        message: `Your transfer request for ${transferRequest.asset.assetTag} was rejected`,
        metadata: { transferRequestId: requestId, note: rejectionNote },
      });

      return res.status(200).json({
        success: true,
        message: "Transfer request rejected",
      });
    }

    await prisma.$transaction(async (tx) => {
      // Close old allocation
      await tx.allocation.update({
        where: { id: transferRequest.allocationId },
        data: { status: "RETURNED", actualReturnDate: new Date() },
      });

      // Create new allocation for requester
      await tx.allocation.create({
        data: {
          assetId: transferRequest.assetId,
          userId: transferRequest.requesterId,
          allocatedById: req.user.id,
          status: "ACTIVE",
        },
      });

      // Update transfer request
      await tx.transferRequest.update({
        where: { id: requestId },
        data: {
          status: "REALLOCATED",
          approverId: req.user.id,
          resolvedAt: new Date(),
        },
      });

      // Asset status stays ALLOCATED
    });

    await sendNotification({
      userId: transferRequest.requesterId,
      type: "TRANSFER_APPROVED",
      title: "Transfer Request Approved",
      message: `${transferRequest.asset.name} (${transferRequest.asset.assetTag}) has been transferred to you`,
      metadata: { assetId: transferRequest.assetId },
    });

    await logActivity({
      userId: req.user.id,
      action: "APPROVE",
      entity: "TransferRequest",
      entityId: requestId,
      description: `Transfer request for ${transferRequest.asset.assetTag} approved`,
      ipAddress: req.ip,
    });

    res.status(200).json({
      success: true,
      message: "Transfer request approved. Asset re-allocated successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const getAllocations = async (req, res, next) => {
  try {
    const { status, userId, departmentId, isOverdue, page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    let where = {};

    if (req.user.role === "EMPLOYEE") {
      where.userId = req.user.id; // Employees see only their own
    } else if (req.user.role === "DEPARTMENT_HEAD") {
      where.departmentId = req.user.departmentId; // Dept head sees their dept
    } else {
      // ASSET_MANAGER / ADMIN see all, with optional filters
      if (userId) where.userId = userId;
      if (departmentId) where.departmentId = departmentId;
    }

    if (status) where.status = status;
    if (isOverdue === "true") where.isOverdue = true;

    const [allocations, total] = await Promise.all([
      prisma.allocation.findMany({
        where,
        include: {
          asset: {
            select: { id: true, assetTag: true, name: true, category: true },
          },
          user: { select: { id: true, name: true, email: true } },
          department: { select: { id: true, name: true } },
        },
        orderBy: { allocatedAt: "desc" },
        skip,
        take: parseInt(limit),
      }),
      prisma.allocation.count({ where }),
    ]);

    res.status(200).json({
      success: true,
      data: {
        allocations,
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