import express from "express";
import { body, param } from "express-validator";

import {
  getFaculty,
  getFacultyById,
  createFaculty,
  updateFaculty,
  deleteFaculty,
} from "../controllers/facultyController.js";
import { validate } from "../middleware/validate.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

const required = ["name", "designation", "initials", "subject", "experience", "classes", "bio"];

const createRules = required.map((f) =>
  body(f).trim().notEmpty().withMessage(`${f} is required`)
);
const updateRules = required.map((f) =>
  body(f).optional().trim().notEmpty().withMessage(`${f} cannot be empty`)
);

const idRule = param("id").isMongoId().withMessage("Invalid faculty id");

router.get("/", getFaculty);
router.get("/:id", idRule, validate, getFacultyById);

router.post("/", protect, createRules, validate, createFaculty);
router.put("/:id", protect, idRule, updateRules, validate, updateFaculty);
router.delete("/:id", protect, idRule, validate, deleteFaculty);

export default router;