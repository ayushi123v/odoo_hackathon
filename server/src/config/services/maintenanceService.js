import prisma from "../config/db.js";
import { createError } from "../utils/createError.js";

const VALID_MAINTENANCE_TRANSITIONS = {
  PENDING: ["APPROVED", "REJECTED"],
  APPROVED: ["TECHNICIAN_ASSIGNED"],
  TECHNICIAN_ASSIGNED: ["IN_PROGRESS"],
  IN_PROGRESS: ["RESOLVED"],
  REJECTED: [],
  RESOLVED: [],
};

export const validateMaintenanceTransition = (currentStatus, action) => {
  const actionToStatus = {
    APPROVE: "APPROVED",
    REJECT: "REJECTED",
    ASSIGN_TECHNICIAN: "TECHNICIAN_ASSIGNED",
    START: "IN_PROGRESS",
    RESOLVE: "RESOLVED",
  };

  const newStatus = actionToStatus[action];
  const allowed = VALID_MAINTENANCE_TRANSITIONS[currentStatus] ?? [];

  if (!allowed.includes(newStatus)) {
    throw createError(
      400,
      `Cannot perform ${action} on a request with status ${currentStatus}`
    );
  }

  return newStatus;
};

export const getAssetMaintenanceHistory = async (assetId) => {
  return prisma.maintenanceRequest.findMany({
    where: { assetId },
    include: {
      requester: { select: { id: true, name: true } },
      approver: { select: { id: true, name: true } },
      technician: { select: { id: true, name: true } },
    },
    orderBy: { requestedAt: "desc" },
  });
};

export const getMaintenanceStats = async () => {
  const [pending, inProgress, resolvedThisMonth] = await Promise.all([
    prisma.maintenanceRequest.count({ where: { status: "PENDING" } }),
    prisma.maintenanceRequest.count({
      where: { status: { in: ["IN_PROGRESS", "TECHNICIAN_ASSIGNED"] } },
    }),
    prisma.maintenanceRequest.count({
      where: {
        status: "RESOLVED",
        resolvedAt: {
          gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
        },
      },
    }),
  ]);

  return { pending, inProgress, resolvedThisMonth };
};