import express from "express";
import { body } from "express-validator";
import rateLimit from "express-rate-limit";

import { loginAdmin, getMe } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";

const router = express.Router();

// Slows down password-guessing attacks
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: "Too many login attempts. Please try again after 15 minutes.",
  },
});

const loginRules = [
  body("email").trim().isEmail().withMessage("Enter a valid email"),
  body("password").notEmpty().withMessage("Password is required"),
];

router.post("/login", loginLimiter, loginRules, validate, loginAdmin);
router.get("/me", protect, getMe);

export default router;