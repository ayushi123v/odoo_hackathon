import express from "express";
import {
  raiseMaintenanceRequest,
  actionMaintenanceRequest,
  getMaintenanceRequests,
} from "../../controllers/maintenanceController.js";
import { authenticate } from "../../middleware/authMiddleware.js";
import { requireRole } from "../../middleware/roleMiddleware.js";

const router = express.Router();
router.use(authenticate);

router.get("/", getMaintenanceRequests);
router.post("/", raiseMaintenanceRequest);
router.patch(
  "/:requestId/action",
  requireRole("ASSET_MANAGER", "ADMIN"),
  actionMaintenanceRequest
);

export default router;
