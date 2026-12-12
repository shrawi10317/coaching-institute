import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

import courseRoutes from "./routes/courseRoutes.js";
import facultyRoutes from "./routes/facultyRoutes.js";
import resultRoutes from "./routes/resultRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";
import enquiryRoutes from "./routes/enquiryRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import path from "path";
import uploadRoutes from "./routes/uploadRoutes.js";

dotenv.config();

const app = express();

// Allow only our React app to call this API
app.use(cors({ origin: process.env.CLIENT_URL }));

// Lets the server read JSON sent in a request body
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.send("Coaching Institute API is running!");
});

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Server is running" });
});

// API routes
app.use("/api/courses", courseRoutes);
app.use("/api/faculty", facultyRoutes);
app.use("/api/results", resultRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/enquiries",enquiryRoutes)
app.use("/api/auth",authRoutes)
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/api/upload", uploadRoutes);

// These two must stay LAST
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Connect to the database first, then start listening
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});