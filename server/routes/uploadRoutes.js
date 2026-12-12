import express from "express";

import upload from "../middleware/uploadMiddleware.js";
import { uploadImage } from "../controllers/uploadController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// protect runs first, so only a logged-in admin can upload.
// "image" is the field name the form must use.
router.post("/", protect, upload.single("image"), uploadImage);

export default router;