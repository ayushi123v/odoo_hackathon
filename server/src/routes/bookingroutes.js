import express from "express";
import {
  createBooking,
  getBookings,
  getAssetCalendar,
  cancelBooking,
  rescheduleBooking,
} from "../../controllers/bookingController.js";
import { authenticate } from "../../middleware/authMiddleware.js";
import { requireRole } from "../../middleware/roleMiddleware.js";

const router = express.Router();

router.use(authenticate);

router.get("/", getBookings);
router.post("/", createBooking);                           

router.get(
  "/asset/:assetId/calendar",
  getAssetCalendar                                         
);

router.patch("/:bookingId/cancel", cancelBooking);
router.patch("/:bookingId/reschedule", rescheduleBooking);

export default router;