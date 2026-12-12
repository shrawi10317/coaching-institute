import Admin from "../models/Admin.js";
import generateToken from "../utils/generateToken.js";

// POST /api/auth/login  (public)
export const loginAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // "+password" asks for the hidden password hash, which is normally excluded
    const admin = await Admin.findOne({ email }).select("+password");

    // The same message for "no such email" and "wrong password",
    // so attackers can't tell which emails exist
    if (!admin || !(await admin.matchPassword(password))) {
      res.status(401);
      throw new Error("Invalid email or password");
    }

    res.json({
      success: true,
      token: generateToken(admin._id),
      admin: { id: admin._id, name: admin.name, email: admin.email },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/me  (admin only: confirms the token is still valid)
export const getMe = (req, res) => {
  res.json({
    success: true,
    admin: { id: req.admin._id, name: req.admin.name, email: req.admin.email },
  });
};