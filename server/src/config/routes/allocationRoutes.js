// src/routes/allocationRoutes.js
import express from "express";
import {
  allocateAsset,
  returnAsset,
  createTransferRequest,
  actionTransferRequest,
  getAllocations,
} from "../controllers/allocationController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { requireRole, requireMinRole } from "../middleware/roleMiddleware.js";

const router = express.Router();

// All allocation routes require authentication
router.use(authenticate);

// ── Allocation management ─────────────────────────────────────────────────────
router.get("/", getAllocations);                            // Role-scoped

router.post(
  "/",
  requireRole("ASSET_MANAGER", "ADMIN"),
  allocateAsset
);

router.patch(
  "/:allocationId/return",
  requireRole("ASSET_MANAGER", "ADMIN"),
  returnAsset
);

// ── Transfer requests ──────────────────────────────────────────────────────────
router.post(
  "/:allocationId/transfer-request",
  // Any authenticated user can request a transfer
  createTransferRequest
);

router.patch(
  "/transfer-requests/:requestId/action",
  requireRole("ASSET_MANAGER", "DEPARTMENT_HEAD", "ADMIN"),
  actionTransferRequest
);

export default router;