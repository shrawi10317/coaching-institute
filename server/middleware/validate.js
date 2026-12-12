import { validationResult } from "express-validator";

// Runs after the validation rules. If any rule failed, stop and reply with 400.
export const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors
        .array()
        .map((e) => e.msg)
        .join(", "),
    });
  }

  next();
};