import express from "express";
import { body, param } from "express-validator";

import {
  createEnquiry,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
  getEnquiryStats,
} from "../controllers/enquiryController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";

const router = express.Router();

const createRules = [
  body("studentName")
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Student name must be 2 to 100 characters"),
  body("studentClass").trim().notEmpty().withMessage("Class is required"),
  body("course").trim().notEmpty().withMessage("Course is required"),
  body("branch").trim().notEmpty().withMessage("Branch is required"),
  body("parentName")
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Parent name must be 2 to 100 characters"),
  body("phone")
    .trim()
    .matches(/^[6-9]\d{9}$/)
    .withMessage("Enter a valid 10-digit mobile number"),
  body("email")
    .optional({ values: "falsy" })
    .trim()
    .isEmail()
    .withMessage("Enter a valid email address"),
  body("note")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Note must be 1000 characters or less"),
];

const statusRules = [
  body("status")
    .isIn(["Pending", "Contacted", "Admitted", "Rejected"])
    .withMessage("Invalid status"),
];

const idRule = param("id").isMongoId().withMessage("Invalid enquiry id");

// Public: the Admission form
router.post("/", createRules, validate, createEnquiry);

// Admin only. "/stats" must come BEFORE "/:id", or "stats" is read as an id.
router.get("/stats", protect, getEnquiryStats);
router.get("/", protect, getEnquiries);
router.put("/:id", protect, idRule, statusRules, validate, updateEnquiryStatus);
router.delete("/:id", protect, idRule, validate, deleteEnquiry);

export default router;