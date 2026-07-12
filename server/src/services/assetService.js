import prisma from "../config/db.js";
import { createError } from "../utils/createError.js";

export const generateAssetTag = async () => {
  
  const updated = await prisma.assetTagCounter.update({
    where: { id: 1 },
    data: { counter: { increment: 1 } },
    select: { counter: true },
  });

  return `AF-${String(updated.counter).padStart(4, "0")}`;
};


const VALID_TRANSITIONS = {
  AVAILABLE: ["ALLOCATED", "RESERVED", "UNDER_MAINTENANCE", "RETIRED"],
  ALLOCATED: ["AVAILABLE", "UNDER_MAINTENANCE", "LOST"],
  RESERVED: ["AVAILABLE", "ALLOCATED"],
  UNDER_MAINTENANCE: ["AVAILABLE", "RETIRED", "DISPOSED"],
  LOST: ["AVAILABLE", "DISPOSED"],
  RETIRED: ["DISPOSED"],
  DISPOSED: [], 
};

export const validateStatusTransition = (currentStatus, newStatus) => {
  const allowed = VALID_TRANSITIONS[currentStatus] ?? [];

  if (!allowed.includes(newStatus)) {
    throw createError(
      400,
      `Invalid status transition: ${currentStatus} → ${newStatus}. Allowed: ${allowed.join(", ") || "none"}`
    );
  }

  return true;
};




export const flagOverdueAllocations = async () => {
  const now = new Date();

  
  const overdueAllocations = await prisma.allocation.findMany({
    where: {
      status: "ACTIVE",
      isOverdue: false,
      expectedReturnDate: { lt: now },
    },
    include: {
      asset: { select: { id: true, assetTag: true, name: true } },
      user: { select: { id: true, name: true, email: true } },
      department: { select: { id: true, name: true } },
    },
  });

  if (overdueAllocations.length === 0) return [];

  
  const overdueIds = overdueAllocations.map((a) => a.id);
  await prisma.allocation.updateMany({
    where: { id: { in: overdueIds } },
    data: { status: "OVERDUE", isOverdue: true },
  });

  return overdueAllocations;
};


export const getDashboardKPIs = async (role, userId, departmentId) => {
  const isManager = ["ASSET_MANAGER", "ADMIN"].includes(role);

  const [
    assetsAvailable,
    assetsAllocated,
    maintenanceToday,
    activeBookings,
    pendingTransfers,
    upcomingReturns,
    overdueReturns,
    pendingMaintenance,
  ] = await Promise.all([
    prisma.asset.count({ where: { status: "AVAILABLE" } }),

    prisma.asset.count({ where: { status: "ALLOCATED" } }),

    prisma.maintenanceRequest.count({
      where: {
        status: { in: ["IN_PROGRESS", "TECHNICIAN_ASSIGNED"] },
        ...(isManager ? {} : { requesterId: userId }),
      },
    }),

    prisma.booking.count({
      where: {
        status: { in: ["UPCOMING", "ONGOING"] },
        ...(isManager ? {} : { userId }),
      },
    }),

    prisma.transferRequest.count({
      where: {
        status: "REQUESTED",
        ...(isManager ? {} : { requesterId: userId }),
      },
    }),

    prisma.allocation.count({
      where: {
        status: "ACTIVE",
        isOverdue: false,
        expectedReturnDate: {
          gte: new Date(),
          lte: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), 
        },
        ...(isManager ? {} : { userId }),
      },
    }),

    prisma.allocation.count({
      where: {
        isOverdue: true,
        ...(isManager ? {} : { userId }),
      },
    }),

    isManager
      ? prisma.maintenanceRequest.count({ where: { status: "PENDING" } })
      : Promise.resolve(0),
  ]);

  return {
    assetsAvailable,
    assetsAllocated,
    maintenanceToday,
    activeBookings,
    pendingTransfers,
    upcomingReturns,
    overdueReturns,
    pendingMaintenance,
  };
};


export const buildAssetFilter = (query) => {
  const {
    search,      
    categoryId,
    status,
    departmentId,
    location,
    isBookable,
    condition,
  } = query;

  const where = {};

  if (search) {
    where.OR = [
      { assetTag: { contains: search, mode: "insensitive" } },
      { name: { contains: search, mode: "insensitive" } },
      { serialNumber: { contains: search, mode: "insensitive" } },
    ];
  }

  if (categoryId) where.categoryId = categoryId;
  if (status) where.status = status;
  if (location) where.location = { contains: location, mode: "insensitive" };
  if (isBookable !== undefined) where.isBookable = isBookable === "true";
  if (condition) where.condition = condition;

  return where;
};