import express from "express";
import {
  getKPIs,
  getOverdueAllocations,
  getRecentActivity,
  getUpcomingReturns,
} from "../../controllers/dashboardController.js";
import { authenticate } from "../../middleware/authMiddleware.js";

const router = express.Router();
router.use(authenticate);

router.get("/kpis", getKPIs);
router.get("/overdue", getOverdueAllocations);
router.get("/recent-activity", getRecentActivity);
router.get("/upcoming-returns", getUpcomingReturns);

export default router;