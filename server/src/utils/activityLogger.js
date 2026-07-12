import prisma from "../config/db.js";

export const logActivity = async ({
  userId,
  action,
  entity,
  entityId,
  description,
  metadata,
  ipAddress,
  userAgent,
}) => {
  try {
    await prisma.activityLog.create({
      data: {
        userId: userId ?? null,
        action,
        entity,
        entityId: entityId ?? null,
        description,
        metadata: metadata ?? null,
        ipAddress: ipAddress ?? null,
        userAgent: userAgent ?? null,
      },
    });
  } catch (error) {
    console.error("[ActivityLog] Failed to write log:", error.message);
  }
};