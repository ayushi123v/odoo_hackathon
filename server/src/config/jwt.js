import jwt from "jsonwebtoken";
import crypto from "crypto";


const {
  JWT_ACCESS_SECRET,
  JWT_REFRESH_SECRET,
  JWT_ACCESS_EXPIRY = "15m",
  JWT_REFRESH_EXPIRY = "7d",
} = process.env;

if (!JWT_ACCESS_SECRET || !JWT_REFRESH_SECRET) {
  throw new Error(
    "FATAL: JWT_ACCESS_SECRET and JWT_REFRESH_SECRET must be set in environment"
  );
}

if (JWT_ACCESS_SECRET.length < 32 || JWT_REFRESH_SECRET.length < 32) {
  throw new Error("FATAL: JWT secrets must be at least 32 characters long");
}



export const generateAccessToken = (user) => {
  const payload = {
    sub: user.id,         
    role: user.role,
    email: user.email,
    departmentId: user.departmentId ?? null,
  };

  return jwt.sign(payload, JWT_ACCESS_SECRET, {
    expiresIn: JWT_ACCESS_EXPIRY,
    issuer: "assetflow",
    audience: "assetflow-client",
  });
};

export const generateRefreshToken = () => {
  const rawToken = crypto.randomBytes(64).toString("hex");
  const hashedToken = hashRefreshToken(rawToken);
  return { rawToken, hashedToken };
};



export const verifyAccessToken = (token) => {
  return jwt.verify(token, JWT_ACCESS_SECRET, {
    issuer: "assetflow",
    audience: "assetflow-client",
  });
};

export const verifyRefreshTokenJWT = (token) => {
  return jwt.verify(token, JWT_REFRESH_SECRET, {
    issuer: "assetflow",
    audience: "assetflow-client",
  });
};

export const hashRefreshToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};


export const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000, 
  path: "/api/auth",                
};

export const clearCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
  path: "/api/auth",
};