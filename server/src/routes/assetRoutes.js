import express from "express";
import {
  registerAsset,
  getAssets,
  getAssetById,
  getAssetByTag,
  updateAsset,
} from "../../controllers/assetController.js";
import { authenticate } from "../../middleware/authMiddleware.js";
import { requireRole } from "../../middleware/roleMiddleware.js";

const router = express.Router();
router.use(authenticate);

router.get("/", getAssets);
router.post("/", requireRole("ASSET_MANAGER", "ADMIN"), registerAsset);
router.get("/tag/:assetTag", getAssetByTag);
router.get("/:assetId", getAssetById);
router.patch("/:assetId", requireRole("ASSET_MANAGER", "ADMIN"), updateAsset);

export default router;