import Gallery from "../models/Gallery.js";

const pickFields = (b) => ({
  title: b.title,
  image: b.image,
  category: b.category,
  isSample: b.isSample,
  isActive: b.isActive,
});

const removeUndefined = (obj) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));

// GET /api/gallery (public)
export const getGallery = async (req, res, next) => {
  try {
    const items = await Gallery.find({ isActive: true }).sort({ createdAt: 1 });
    res.json({ success: true, count: items.length, data: items });
  } catch (error) {
    next(error);
  }
};

// GET /api/gallery/:id (public)
export const getGalleryById = async (req, res, next) => {
  try {
    const item = await Gallery.findOne({ _id: req.params.id, isActive: true });
    if (!item) {
      res.status(404);
      throw new Error("Gallery item not found");
    }
    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// POST /api/gallery (admin, protected later)
export const createGalleryItem = async (req, res, next) => {
  try {
    const item = await Gallery.create(removeUndefined(pickFields(req.body)));
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// PUT /api/gallery/:id (admin, protected later)
export const updateGalleryItem = async (req, res, next) => {
  try {
    const item = await Gallery.findByIdAndUpdate(
      req.params.id,
      removeUndefined(pickFields(req.body)),
      { new: true, runValidators: true }
    );
    if (!item) {
      res.status(404);
      throw new Error("Gallery item not found");
    }
    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/gallery/:id (admin, protected later)
export const deleteGalleryItem = async (req, res, next) => {
  try {
    const item = await Gallery.findByIdAndDelete(req.params.id);
    if (!item) {
      res.status(404);
      throw new Error("Gallery item not found");
    }
    res.json({ success: true, message: "Gallery item deleted" });
  } catch (error) {
    next(error);
  }
};