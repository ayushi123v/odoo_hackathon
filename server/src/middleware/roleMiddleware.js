import { createError } from "../utils/createError.js";

const ROLE_HIERARCHY = {
  EMPLOYEE: 0,
  DEPARTMENT_HEAD: 1,
  ASSET_MANAGER: 2,
  ADMIN: 3,
};

export const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(createError(401, "Authentication required"));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        createError(
          403,
          `Access denied. Required role(s): ${allowedRoles.join(", ")}`
        )
      );
    }

    next();
  };
};


export const requireMinRole = (minRole) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(createError(401, "Authentication required"));
    }

    const userLevel = ROLE_HIERARCHY[req.user.role] ?? -1;
    const requiredLevel = ROLE_HIERARCHY[minRole] ?? 999;

    if (userLevel < requiredLevel) {
      return next(
        createError(
          403,
          `Access denied. Minimum required role: ${minRole}`
        )
      );
    }

    next();
  };
};


export const requireOwnerOrRole = (ownerIdExtractor, ...privilegedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(createError(401, "Authentication required"));
    }

    
    if (privilegedRoles.includes(req.user.role)) {
      return next();
    }

    
    const ownerId =
      typeof ownerIdExtractor === "function"
        ? ownerIdExtractor(req)
        : req.params[ownerIdExtractor] ?? req.body[ownerIdExtractor];

    if (req.user.id === ownerId) {
      return next();
    }

    return next(createError(403, "Access denied. You do not own this resource."));
  };
};


export const requireDepartmentAccess = (...privilegedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(createError(401, "Authentication required"));
    }

    if (privilegedRoles.includes(req.user.role)) {
      return next();
    }

    const targetDeptId =
      req.params.departmentId ?? req.body.departmentId ?? req.query.departmentId;

    if (!targetDeptId) {
      return next(); 
    }

    if (req.user.departmentId !== targetDeptId) {
      return next(
        createError(403, "Access denied. You can only access your own department.")
      );
    }

    next();
  };
};