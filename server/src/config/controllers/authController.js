import bcrypt from "bcryptjs";
import crypto from "crypto";
import prisma from "../config/db.js";
import {
  generateAccessToken,
  generateRefreshToken,
  hashRefreshToken,
  verifyRefreshTokenJWT,
  refreshCookieOptions,
  clearCookieOptions,
} from "../config/jwt.js";
import { createError } from "../utils/createError.js";
import { logActivity } from "../utils/activityLogger.js";
import { sendNotification } from "../utils/notificationHelper.js";
import {
  validateSignup,
  validateLogin,
  validateForgotPassword,
  validateResetPassword,
} from "../validators/authValidators.js";

const BCRYPT_ROUNDS = 12; 

export const signup = async (req, res, next) => {
  try {
    
    const { error, value } = validateSignup(req.body);
    if (error) {
      return next(createError(400, error.details[0].message, error.details));
    }

    const { name, email, password, phone } = value;

    
    const existing = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      select: { id: true },
    });

    if (existing) {
      return next(createError(409, "An account with this email already exists"));
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);

    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        passwordHash,
        phone: phone ?? null,
        role: "EMPLOYEE", 
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        createdAt: true,
      },
    });

    await logActivity({
      userId: user.id,
      action: "CREATE",
      entity: "User",
      entityId: user.id,
      description: `New employee account created: ${user.email}`,
      ipAddress: req.ip,
      userAgent: req.get("User-Agent"),
    });

    res.status(201).json({
      success: true,
      message: "Account created successfully. Please log in.",
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};


export const login = async (req, res, next) => {
  try {
    const { error, value } = validateLogin(req.body);
    if (error) {
      return next(createError(400, error.details[0].message));
    }

    const { email, password } = value;

    
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    
    const passwordMatch = user
      ? await bcrypt.compare(password, user.passwordHash)
      : await bcrypt.compare(password, "$2a$12$invalidhashfortimingnull000000000");

    if (!user || !passwordMatch) {
      
      return next(createError(401, "Invalid email or password"));
    }

    if (user.status === "INACTIVE") {
      return next(createError(403, "Your account has been deactivated. Contact your administrator."));
    }

    
    const accessToken = generateAccessToken(user);
    const { rawToken, hashedToken } = generateRefreshToken();

    
    await prisma.user.update({
      where: { id: user.id },
      data: { refreshTokenHash: hashedToken },
    });

    
    res.cookie("refreshToken", rawToken, refreshCookieOptions);

    
    await logActivity({
      userId: user.id,
      action: "LOGIN",
      entity: "User",
      entityId: user.id,
      description: `User logged in: ${user.email}`,
      ipAddress: req.ip,
      userAgent: req.get("User-Agent"),
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        accessToken,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          departmentId: user.departmentId,
          status: user.status,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};





export const refreshToken = async (req, res, next) => {
  try {
    const rawToken = req.cookies?.refreshToken;

    if (!rawToken) {
      return next(createError(401, "Refresh token not provided"));
    }

    
    const hashedToken = hashRefreshToken(rawToken);

    const user = await prisma.user.findFirst({
      where: { refreshTokenHash: hashedToken },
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
      
      res.clearCookie("refreshToken", clearCookieOptions);
      return next(createError(401, "Invalid refresh token"));
    }

    if (user.status === "INACTIVE") {
      res.clearCookie("refreshToken", clearCookieOptions);
      return next(createError(403, "Account deactivated"));
    }

    
    const newAccessToken = generateAccessToken(user);

    res.status(200).json({
      success: true,
      data: { accessToken: newAccessToken },
    });
  } catch (error) {
    next(error);
  }
};




export const logout = async (req, res, next) => {
  try {
    
    if (req.user) {
      await prisma.user.update({
        where: { id: req.user.id },
        data: { refreshTokenHash: null },
      });

      await logActivity({
        userId: req.user.id,
        action: "LOGOUT",
        entity: "User",
        entityId: req.user.id,
        description: `User logged out: ${req.user.email}`,
        ipAddress: req.ip,
        userAgent: req.get("User-Agent"),
      });
    }

    res.clearCookie("refreshToken", clearCookieOptions);

    res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    next(error);
  }
};





export const forgotPassword = async (req, res, next) => {
  try {
    const { error, value } = validateForgotPassword(req.body);
    if (error) {
      return next(createError(400, error.details[0].message));
    }

    const { email } = value;

    
    const successResponse = {
      success: true,
      message: "If an account with that email exists, a reset link has been sent.",
    };

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      select: { id: true, email: true, name: true, status: true },
    });

    if (!user || user.status === "INACTIVE") {
      return res.status(200).json(successResponse);
    }

    
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenHash = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetToken: resetTokenHash,
        resetTokenExpiry: new Date(Date.now() + 15 * 60 * 1000), 
      },
    });

    
    
    
    if (process.env.NODE_ENV !== "production") {
      console.log(`[DEV] Password reset token for ${user.email}: ${resetToken}`);
    }

    res.status(200).json(successResponse);
  } catch (error) {
    next(error);
  }
};




export const resetPassword = async (req, res, next) => {
  try {
    const { error, value } = validateResetPassword(req.body);
    if (error) {
      return next(createError(400, error.details[0].message));
    }

    const { token, password } = value;

    
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    const user = await prisma.user.findFirst({
      where: {
        resetToken: tokenHash,
        resetTokenExpiry: { gt: new Date() }, 
      },
    });

    if (!user) {
      return next(createError(400, "Invalid or expired reset token"));
    }

    
    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordHash,
        resetToken: null,
        resetTokenExpiry: null,
        refreshTokenHash: null, 
      },
    });

    await logActivity({
      userId: user.id,
      action: "UPDATE",
      entity: "User",
      entityId: user.id,
      description: "Password reset successfully",
      ipAddress: req.ip,
      userAgent: req.get("User-Agent"),
    });

    res.status(200).json({
      success: true,
      message: "Password reset successfully. Please log in with your new password.",
    });
  } catch (error) {
    next(error);
  }
};





export const getMe = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        phone: true,
        avatarUrl: true,
        departmentId: true,
        department: {
          select: { id: true, name: true },
        },
        createdAt: true,
      },
    });

    if (!user) {
      return next(createError(404, "User not found"));
    }

    res.status(200).json({
      success: true,
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};