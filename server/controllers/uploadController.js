// POST /api/upload  (admin only)
export const uploadImage = (req, res, next) => {
  if (!req.file) {
    res.status(400);
    return next(new Error("Please choose an image to upload"));
  }

  res.status(201).json({
    success: true,
    path: `/uploads/${req.file.filename}`,
  });
};