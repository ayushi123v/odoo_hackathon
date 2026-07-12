import prisma from "../config/db.js";
import { createError } from "../utils/createError.js";
import { logActivity } from "../utils/activityLogger.js";
import {
  generateAssetTag,
  buildAssetFilter,
  validateStatusTransition,
} from "../services/assetService.js";
import {
  validateAssetRegistration,
  validateAssetUpdate,
} from "../validators/assetValidators.js";

export const registerAsset = async (req, res, next) => {
  try {
    const { error, value } = validateAssetRegistration(req.body);
    if (error) return next(createError(400, error.details[0].message));

    const category = await prisma.assetCategory.findUnique({
      where: { id: value.categoryId },
    });
    if (!category) return next(createError(404, "Asset category not found"));

    const assetTag = await generateAssetTag();

    const asset = await prisma.asset.create({
      data: {
        ...value,
        assetTag,
        status: "AVAILABLE",
      },
      include: {
        category: { select: { id: true, name: true } },
      },
    });

    await logActivity({
      userId: req.user.id,
      action: "CREATE",
      entity: "Asset",
      entityId: asset.id,
      description: `Asset registered: ${asset.assetTag} - ${asset.name}`,
      ipAddress: req.ip,
    });

    res.status(201).json({
      success: true,
      message: "Asset registered successfully",
      data: { asset },
    });
  } catch (error) {
    next(error);
  }
};

export const getAssets = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where = buildAssetFilter(req.query);

    const [assets, total] = await Promise.all([
      prisma.asset.findMany({
        where,
        include: {
          category: { select: { id: true, name: true } },
          allocations: {
            where: { status: "ACTIVE" },
            select: {
              id: true,
              user: { select: { id: true, name: true } },
              department: { select: { id: true, name: true } },
              expectedReturnDate: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: parseInt(limit),
      }),
      prisma.asset.count({ where }),
    ]);

    res.status(200).json({
      success: true,
      data: {
        assets,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getAssetById = async (req, res, next) => {
  try {
    const { assetId } = req.params;

    const asset = await prisma.asset.findUnique({
      where: { id: assetId },
      include: {
        category: true,
        allocations: {
          include: {
            user: { select: { id: true, name: true, email: true } },
            department: { select: { id: true, name: true } },
          },
          orderBy: { allocatedAt: "desc" },
        },
        maintenanceRequests: {
          include: {
            requester: { select: { id: true, name: true } },
            technician: { select: { id: true, name: true } },
          },
          orderBy: { requestedAt: "desc" },
        },
        bookings: {
          where: { status: { in: ["UPCOMING", "ONGOING"] } },
          include: {
            user: { select: { id: true, name: true } },
          },
          orderBy: { startTime: "asc" },
        },
      },
    });

    if (!asset) return next(createError(404, "Asset not found"));

    res.status(200).json({
      success: true,
      data: { asset },
    });
  } catch (error) {
    next(error);
  }
};

export const getAssetByTag = async (req, res, next) => {
  try {
    const { assetTag } = req.params;

    const asset = await prisma.asset.findUnique({
      where: { assetTag: assetTag.toUpperCase() },
      include: {
        category: { select: { id: true, name: true } },
        allocations: {
          where: { status: "ACTIVE" },
          include: {
            user: { select: { id: true, name: true } },
          },
        },
      },
    });

    if (!asset) return next(createError(404, "Asset not found"));

    res.status(200).json({
      success: true,
      data: { asset },
    });
  } catch (error) {
    next(error);
  }
};

export const updateAsset = async (req, res, next) => {
  try {
    const { assetId } = req.params;
    const { error, value } = validateAssetUpdate(req.body);
    if (error) return next(createError(400, error.details[0].message));

    const asset = await prisma.asset.findUnique({ where: { id: assetId } });
    if (!asset) return next(createError(404, "Asset not found"));

    if (value.status && value.status !== asset.status) {
      validateStatusTransition(asset.status, value.status);
    }

    const updated = await prisma.asset.update({
      where: { id: assetId },
      data: value,
      include: {
        category: { select: { id: true, name: true } },
      },
    });

    await logActivity({
      userId: req.user.id,
      action: "UPDATE",
      entity: "Asset",
      entityId: assetId,
      description: `Asset ${asset.assetTag} updated`,
      metadata: { changes: value },
      ipAddress: req.ip,
    });

    res.status(200).json({
      success: true,
      message: "Asset updated successfully",
      data: { asset: updated },
    });
  } catch (error) {
    next(error);
  }
};