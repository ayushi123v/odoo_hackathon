



import { verifyAccessToken } from "../config/jwt.js";
import { createError } from "../utils/createError.js";
import prisma from "../config/db.js";

/**
 * Primary authentication guard
 * Reads Bearer token from Authorization header
 * Validates signature, expiry, and that the user still exists and is ACTIVE
 */
export const authenticate = async (req, res, next) => {
  try {
    
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(createError(401, "Authentication required"));
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return next(createError(401, "Authentication token missing"));
    }

    
    let decoded;
    try {
      decoded = verifyAccessToken(token);
    } catch (err) {
      if (err.name === "TokenExpiredError") {
        return next(createError(401, "Token expired. Please refresh your session."));
      }
      if (err.name === "JsonWebTokenError") {
        return next(createError(401, "Invalid token"));
      }
      return next(createError(401, "Token verification failed"));
    }

    
    
    const user = await prisma.user.findUnique({
      where: { id: decoded.sub },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        status: true,
        departmentId: true,
      },
    });

    if (!user) {
      return next(createError(401, "Account not found"));
    }

    if (user.status === "INACTIVE") {
      return next(createError(403, "Account has been deactivated"));
    }

    
    req.user = user;
    next();
  } catch (error) {
    next(createError(500, "Authentication error"));
  }
};

export const optionalAuthenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(); 
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyAccessToken(token);

    const user = await prisma.user.findUnique({
      where: { id: decoded.sub },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        status: true,
        departmentId: true,
      },
    });

    if (user && user.status === "ACTIVE") {
      req.user = user;
    }

    next();
  } catch {
    
    next();
  }
};