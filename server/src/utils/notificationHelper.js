import prisma from "../config/db.js";

export const sendNotification = async ({
  userId,
  type,
  title,
  message,
  metadata = null,
}) => {
  try {
    await prisma.notification.create({
      data: {
        userId,
        type,
        title,
        message,
        metadata,
      },
    });
  } catch (error) {
    console.error("[Notification] Failed to create notification:", error.message);
  }
};

export const sendBulkNotifications = async (notifications) => {
  try {
    await prisma.notification.createMany({
      data: notifications.map(({ userId, type, title, message, metadata }) => ({
        userId,
        type,
        title,
        message,
        metadata: metadata ?? null,
      })),
    });
  } catch (error) {
    console.error("[Notification] Bulk notification failed:", error.message);
  }
};