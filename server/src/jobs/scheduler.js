import cron from "node-cron";
import { flagOverdueAllocations } from "../services/assetService.js";
import {
  syncBookingStatuses,
  getUpcomingBookingsForReminder,
} from "../services/bookingService.js";
import { sendNotification } from "../utils/notificationHelper.js";
import { logActivity } from "../utils/activityLogger.js";
import prisma from "../config/db.js";

export const startScheduledJobs = () => {
  console.log("Starting scheduled background jobs...");

  cron.schedule("*/15 * * * *", async () => {
    try {
      await syncBookingStatuses();
    } catch (err) {
      console.error("[Scheduler] Booking status sync failed:", err.message);
    }
  });

  cron.schedule("*/30 * * * *", async () => {
    try {
      const upcomingBookings = await getUpcomingBookingsForReminder(30);

      for (const booking of upcomingBookings) {
        await sendNotification({
          userId: booking.userId,
          type: "BOOKING_REMINDER",
          title: "Booking Starting Soon",
          message: `Your booking for ${booking.asset.name} starts in 30 minutes`,
          metadata: { bookingId: booking.id },
        });

        await prisma.booking.update({
          where: { id: booking.id },
          data: { reminderSent: true },
        });
      }
    } catch (err) {
      console.error("[Scheduler] Booking reminder job failed:", err.message);
    }
  });

  cron.schedule("0 * * * *", async () => {
    try {
      const overdueAllocations = await flagOverdueAllocations();

      for (const allocation of overdueAllocations) {
        if (allocation.userId) {
          await sendNotification({
            userId: allocation.userId,
            type: "OVERDUE_RETURN",
            title: "Asset Return Overdue",
            message: `${allocation.asset.name} (${allocation.asset.assetTag}) was due for return and is now overdue`,
            metadata: {
              assetId: allocation.assetId,
              allocationId: allocation.id,
            },
          });
        }

        await logActivity({
          action: "UPDATE",
          entity: "Allocation",
          entityId: allocation.id,
          description: `Allocation flagged as overdue for asset ${allocation.asset.assetTag}`,
        });
      }

      if (overdueAllocations.length > 0) {
        console.log(`[Scheduler] Flagged ${overdueAllocations.length} overdue allocations`);
      }
    } catch (err) {
      console.error("[Scheduler] Overdue check failed:", err.message);
    }
  });

  console.log("Scheduled jobs active");
};