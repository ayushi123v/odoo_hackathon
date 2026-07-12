
import express from "express";
import rateLimit from "express-rate-limit";
import {
  signup,
  login,
  refreshToken,
  logout,
  forgotPassword,
  resetPassword,
  getMe,
} from "../controllers/authController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();




const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 10,                   
  message: {
    success: false,
    message: "Too many attempts. Please try again after 15 minutes.",
  },
  standardHeaders: true,
  legacyHeaders: false,
  
  skipSuccessfulRequests: true,
});

const passwordLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, 
  max: 5,
  message: {
    success: false,
    message: "Too many password reset attempts. Try again in 1 hour.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});




router.post("/signup", authLimiter, signup);
router.post("/login", authLimiter, login);
router.post("/refresh", refreshToken);           
router.post("/forgot-password", passwordLimiter, forgotPassword);
router.post("/reset-password", passwordLimiter, resetPassword);


router.post("/logout", authenticate, logout);
router.get("/me", authenticate, getMe);

export default router;