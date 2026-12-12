import express from "express";
import { body, param } from "express-validator";

import {
  getResults,
  getResultById,
  createResult,
  updateResult,
  deleteResult,
} from "../controllers/resultController.js";
import { validate } from "../middleware/validate.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

const createRules = [
  body("studentName").trim().notEmpty().withMessage("Student name is required"),
  body("exam").trim().notEmpty().withMessage("Exam is required"),
  body("score").trim().notEmpty().withMessage("Score is required"),
  body("year").isInt({ min: 2000, max: 2100 }).withMessage("Year must be between 2000 and 2100"),
];

const updateRules = [
  body("studentName").optional().trim().notEmpty().withMessage("Student name cannot be empty"),
  body("exam").optional().trim().notEmpty().withMessage("Exam cannot be empty"),
  body("score").optional().trim().notEmpty().withMessage("Score cannot be empty"),
  body("year").optional().isInt({ min: 2000, max: 2100 }).withMessage("Year must be between 2000 and 2100"),
];

const idRule = param("id").isMongoId().withMessage("Invalid result id");

router.get("/", getResults);
router.get("/:id", idRule, validate, getResultById);

router.post("/", protect, createRules, validate, createResult);
router.put("/:id", protect, idRule, updateRules, validate, updateResult);
router.delete("/:id", protect, idRule, validate, deleteResult);

export default router;