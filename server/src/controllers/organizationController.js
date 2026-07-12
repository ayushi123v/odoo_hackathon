import prisma from "../config/db.js";
import { createError } from "../utils/createError.js";
import { logActivity } from "../utils/activityLogger.js";
import { sendNotification } from "../utils/notificationHelper.js";
import {
  validateDepartment,
  validateAssetCategory,
  validatePromoteEmployee,
  validateUpdateEmployee,
} from "../validators/organizationValidators.js";

export const createDepartment = async (req, res, next) => {
  try {
    const { error, value } = validateDepartment(req.body);
    if (error) return next(createError(400, error.details[0].message));

    const { name, description, parentId, headId, status } = value;

    if (parentId) {
      const parent = await prisma.department.findUnique({
        where: { id: parentId },
      });
      if (!parent) return next(createError(404, "Parent department not found"));
    }

    if (headId) {
      const head = await prisma.user.findUnique({ where: { id: headId } });
      if (!head) return next(createError(404, "Employee not found"));
    }

    const department = await prisma.department.create({
      data: { name, description, parentId, headId, status },
      include: {
        head: { select: { id: true, name: true, email: true } },
        parent: { select: { id: true, name: true } },
      },
    });

    await logActivity({
      userId: req.user.id,
      action: "CREATE",
      entity: "Department",
      entityId: department.id,
      description: `Department created: ${department.name}`,
      ipAddress: req.ip,
    });

    res.status(201).json({
      success: true,
      message: "Department created successfully",
      data: { department },
    });
  } catch (error) {
    next(error);
  }
};

export const getDepartments = async (req, res, next) => {
  try {
    const { status, search } = req.query;

    const where = {};
    if (status) where.status = status;
    if (search) {
      where.name = { contains: search, mode: "insensitive" };
    }

    const departments = await prisma.department.findMany({
      where,
      include: {
        head: { select: { id: true, name: true, email: true } },
        parent: { select: { id: true, name: true } },
        children: { select: { id: true, name: true } },
        _count: { select: { employees: true } },
      },
      orderBy: { name: "asc" },
    });

    res.status(200).json({
      success: true,
      data: { departments },
    });
  } catch (error) {
    next(error);
  }
};

export const updateDepartment = async (req, res, next) => {
  try {
    const { departmentId } = req.params;
    const { error, value } = validateDepartment(req.body);
    if (error) return next(createError(400, error.details[0].message));

    const department = await prisma.department.findUnique({
      where: { id: departmentId },
    });
    if (!department) return next(createError(404, "Department not found"));

    const updated = await prisma.department.update({
      where: { id: departmentId },
      data: value,
      include: {
        head: { select: { id: true, name: true } },
      },
    });

    await logActivity({
      userId: req.user.id,
      action: "UPDATE",
      entity: "Department",
      entityId: departmentId,
      description: `Department updated: ${updated.name}`,
      ipAddress: req.ip,
    });

    res.status(200).json({
      success: true,
      message: "Department updated successfully",
      data: { department: updated },
    });
  } catch (error) {
    next(error);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    const { error, value } = validateAssetCategory(req.body);
    if (error) return next(createError(400, error.details[0].message));

    const category = await prisma.assetCategory.create({
      data: value,
    });

    await logActivity({
      userId: req.user.id,
      action: "CREATE",
      entity: "AssetCategory",
      entityId: category.id,
      description: `Asset category created: ${category.name}`,
      ipAddress: req.ip,
    });

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: { category },
    });
  } catch (error) {
    next(error);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    const categories = await prisma.assetCategory.findMany({
      include: {
        _count: { select: { assets: true } },
      },
      orderBy: { name: "asc" },
    });

    res.status(200).json({
      success: true,
      data: { categories },
    });
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.params;
    const { error, value } = validateAssetCategory(req.body);
    if (error) return next(createError(400, error.details[0].message));

    const category = await prisma.assetCategory.findUnique({
      where: { id: categoryId },
    });
    if (!category) return next(createError(404, "Category not found"));

    const updated = await prisma.assetCategory.update({
      where: { id: categoryId },
      data: value,
    });

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: { category: updated },
    });
  } catch (error) {
    next(error);
  }
};

export const getEmployees = async (req, res, next) => {
  try {
    const { role, departmentId, status, search, page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where = {};
    if (role) where.role = role;
    if (departmentId) where.departmentId = departmentId;
    if (status) where.status = status;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
      ];
    }

    const [employees, total] = await Promise.all([
      prisma.user.findMany({
        where,
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          status: true,
          phone: true,
          departmentId: true,
          department: { select: { id: true, name: true } },
          createdAt: true,
        },
        orderBy: { name: "asc" },
        skip,
        take: parseInt(limit),
      }),
      prisma.user.count({ where }),
    ]);

    res.status(200).json({
      success: true,
      data: {
        employees,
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

export const getEmployeeById = async (req, res, next) => {
  try {
    const { employeeId } = req.params;

    const employee = await prisma.user.findUnique({
      where: { id: employeeId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        phone: true,
        department: { select: { id: true, name: true } },
        allocations: {
          where: { status: "ACTIVE" },
          include: {
            asset: { select: { id: true, assetTag: true, name: true } },
          },
        },
        createdAt: true,
      },
    });

    if (!employee) return next(createError(404, "Employee not found"));

    res.status(200).json({
      success: true,
      data: { employee },
    });
  } catch (error) {
    next(error);
  }
};

export const promoteEmployee = async (req, res, next) => {
  try {
    const { employeeId } = req.params;
    const { error, value } = validatePromoteEmployee(req.body);
    if (error) return next(createError(400, error.details[0].message));

    const { role, departmentId } = value;

    const employee = await prisma.user.findUnique({
      where: { id: employeeId },
    });

    if (!employee) return next(createError(404, "Employee not found"));

    if (employee.role === "ADMIN") {
      return next(createError(403, "Cannot change role of an Admin account"));
    }

    if (employee.id === req.user.id) {
      return next(createError(403, "You cannot change your own role"));
    }

    if (role === "DEPARTMENT_HEAD" && !departmentId) {
      return next(
        createError(400, "Department is required when promoting to Department Head")
      );
    }

    const updated = await prisma.user.update({
      where: { id: employeeId },
      data: {
        role,
        departmentId: departmentId ?? employee.departmentId,
        promotedById: req.user.id,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        department: { select: { id: true, name: true } },
      },
    });

    if (role === "DEPARTMENT_HEAD" && departmentId) {
      await prisma.department.update({
        where: { id: departmentId },
        data: { headId: employeeId },
      });
    }

    await sendNotification({
      userId: employeeId,
      type: "ROLE_PROMOTED",
      title: "Your Role Has Been Updated",
      message: `Your role has been updated to ${role} by an administrator`,
      metadata: { newRole: role, promotedById: req.user.id },
    });

    await logActivity({
      userId: req.user.id,
      action: "PROMOTE",
      entity: "User",
      entityId: employeeId,
      description: `Employee ${employee.name} promoted to ${role}`,
      metadata: { previousRole: employee.role, newRole: role },
      ipAddress: req.ip,
    });

    res.status(200).json({
      success: true,
      message: `Employee successfully promoted to ${role}`,
      data: { employee: updated },
    });
  } catch (error) {
    next(error);
  }
};

export const updateEmployee = async (req, res, next) => {
  try {
    const { employeeId } = req.params;
    const { error, value } = validateUpdateEmployee(req.body);
    if (error) return next(createError(400, error.details[0].message));

    const employee = await prisma.user.findUnique({
      where: { id: employeeId },
    });
    if (!employee) return next(createError(404, "Employee not found"));

    const updated = await prisma.user.update({
      where: { id: employeeId },
      data: value,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        department: { select: { id: true, name: true } },
      },
    });

    await logActivity({
      userId: req.user.id,
      action: "UPDATE",
      entity: "User",
      entityId: employeeId,
      description: `Employee ${updated.name} updated`,
      ipAddress: req.ip,
    });

    res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      data: { employee: updated },
    });
  } catch (error) {
    next(error);
  }
};