import prisma from "../config/db.js";
import { getDashboardKPIs } from "../services/assetService.js";
import { createError } from "../utils/createError.js";

export const getKPIs = async (req, res, next) => {
  try {
    const kpis = await getDashboardKPIs(
      req.user.role,
      req.user.id,
      req.user.departmentId
    );

    res.status(200).json({
      success: true,
      data: { kpis },
    });
  } catch (error) {
    next(error);
  }
};

export const getOverdueAllocations = async (req, res, next) => {
  try {
    const where = { isOverdue: true };

    if (req.user.role === "EMPLOYEE") {
      where.userId = req.user.id;
    } else if (req.user.role === "DEPARTMENT_HEAD") {
      where.departmentId = req.user.departmentId;
    }

    const overdue = await prisma.allocation.findMany({
      where,
      include: {
        asset: {
          select: { id: true, assetTag: true, name: true, category: true },
        },
        user: { select: { id: true, name: true, email: true } },
        department: { select: { id: true, name: true } },
      },
      orderBy: { expectedReturnDate: "asc" },
      take: 10,
    });

    res.status(200).json({
      success: true,
      data: { overdue },
    });
  } catch (error) {
    next(error);
  }
};

export const getRecentActivity = async (req, res, next) => {
  try {
    const where =
      req.user.role === "EMPLOYEE" ? { userId: req.user.id } : {};

    const activities = await prisma.activityLog.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, role: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 10,
    });

    res.status(200).json({
      success: true,
      data: { activities },
    });
  } catch (error) {
    next(error);
  }
};

export const getUpcomingReturns = async (req, res, next) => {
  try {
    const now = new Date();
    const sevenDaysLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    const where = {
      status: "ACTIVE",
      isOverdue: false,
      expectedReturnDate: { gte: now, lte: sevenDaysLater },
    };

    if (req.user.role === "EMPLOYEE") where.userId = req.user.id;
    if (req.user.role === "DEPARTMENT_HEAD") {
      where.departmentId = req.user.departmentId;
    }

    const upcoming = await prisma.allocation.findMany({
      where,
      include: {
        asset: { select: { id: true, assetTag: true, name: true } },
        user: { select: { id: true, name: true } },
      },
      orderBy: { expectedReturnDate: "asc" },
      take: 10,
    });

    res.status(200).json({
      success: true,
      data: { upcoming },
    });
  } catch (error) {
    next(error);
  }
};