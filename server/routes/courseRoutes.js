import express from "express";
import { body, param } from "express-validator";

import {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
} from "../controllers/courseController.js";
import { validate } from "../middleware/validate.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Rules for creating a course (all required fields must be present)
const createRules = [
  body("label").trim().notEmpty().withMessage("Label is required"),
  body("category").trim().notEmpty().withMessage("Category is required"),
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("level").trim().notEmpty().withMessage("Level is required"),
  body("batch").trim().notEmpty().withMessage("Batch is required"),
  body("tests").trim().notEmpty().withMessage("Tests is required"),
  body("topics").optional().isArray().withMessage("Topics must be a list"),
];

// Rules for updating: every field is optional, but if sent it must be valid
const updateRules = [
  body("label").optional().trim().notEmpty().withMessage("Label cannot be empty"),
  body("category").optional().trim().notEmpty().withMessage("Category cannot be empty"),
  body("title").optional().trim().notEmpty().withMessage("Title cannot be empty"),
  body("description").optional().trim().notEmpty().withMessage("Description cannot be empty"),
  body("level").optional().trim().notEmpty().withMessage("Level cannot be empty"),
  body("batch").optional().trim().notEmpty().withMessage("Batch cannot be empty"),
  body("tests").optional().trim().notEmpty().withMessage("Tests cannot be empty"),
  body("topics").optional().isArray().withMessage("Topics must be a list"),
];

const idRule = param("id").isMongoId().withMessage("Invalid course id");

// Public
// Public
router.get("/", getCourses);
router.get("/:id", idRule, validate, getCourseById);

// Admin only
router.post("/", protect, createRules, validate, createCourse);
router.put("/:id", protect, idRule, updateRules, validate, updateCourse);
router.delete("/:id", protect, idRule, validate, deleteCourse);

export default router;