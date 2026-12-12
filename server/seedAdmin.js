import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "./config/db.js";
import Admin from "./models/Admin.js";

dotenv.config();

const run = async () => {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD in server/.env first.");
    process.exit(1);
  }

  await connectDB();

  const email = ADMIN_EMAIL.trim().toLowerCase();
  const admin = await Admin.findOne({ email });

  if (admin) {
    // Setting the password again triggers the bcrypt hash in the model
    admin.password = ADMIN_PASSWORD;
    if (ADMIN_NAME) admin.name = ADMIN_NAME;
    await admin.save();
    console.log(`Admin updated (password reset): ${email}`);
  } else {
    await Admin.create({
      name: ADMIN_NAME || "Admin",
      email,
      password: ADMIN_PASSWORD,
    });
    console.log(`Admin created: ${email}`);
  }

  await mongoose.connection.close();
};

run();