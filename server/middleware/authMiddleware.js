import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

export const protect = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";

    // The header must look like: Bearer <token>
    if (!header.startsWith("Bearer ")) {
      res.status(401);
      throw new Error("Not authorized, no token");
    }

    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const admin = await Admin.findById(decoded.id);
    if (!admin) {
      res.status(401);
      throw new Error("Not authorized, admin not found");
    }

    req.admin = admin;
    next();
  } catch (error) {
    // Expired or tampered tokens come here too
    res.status(401);
    next(
      error.name === "JsonWebTokenError" || error.name === "TokenExpiredError"
        ? new Error("Not authorized, invalid or expired token")
        : error
    );
  }
};