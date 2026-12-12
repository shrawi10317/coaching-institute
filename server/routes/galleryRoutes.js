import express from "express";
import { body, param } from "express-validator";

import {
  getGallery,
  getGalleryById,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} from "../controllers/galleryController.js";
import { validate } from "../middleware/validate.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

const createRules = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("category").trim().notEmpty().withMessage("Category is required"),
];

const updateRules = [
  body("title").optional().trim().notEmpty().withMessage("Title cannot be empty"),
  body("category").optional().trim().notEmpty().withMessage("Category cannot be empty"),
];

const idRule = param("id").isMongoId().withMessage("Invalid gallery id");

router.get("/", getGallery);
router.get("/:id", idRule, validate, getGalleryById);

router.post("/", protect, createRules, validate, createGalleryItem);
router.put("/:id", protect, idRule, updateRules, validate, updateGalleryItem);
router.delete("/:id", protect, idRule, validate, deleteGalleryItem);

export default router;