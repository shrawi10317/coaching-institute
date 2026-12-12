import Faculty from "../models/Faculty.js";

// Whitelist: only these fields can be saved
const pickFields = (b) => ({
  name: b.name,
  designation: b.designation,
  image: b.image,
  initials: b.initials,
  subject: b.subject,
  experience: b.experience,
  classes: b.classes,
  qualification: b.qualification,
  bio: b.bio,
  isActive: b.isActive,
});

const removeUndefined = (obj) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));

// GET /api/faculty (public: active only)
export const getFaculty = async (req, res, next) => {
  try {
    const items = await Faculty.find({ isActive: true }).sort({ createdAt: 1 });
    res.json({ success: true, count: items.length, data: items });
  } catch (error) {
    next(error);
  }
};

// GET /api/faculty/:id (public)
export const getFacultyById = async (req, res, next) => {
  try {
    const item = await Faculty.findOne({ _id: req.params.id, isActive: true });
    if (!item) {
      res.status(404);
      throw new Error("Faculty member not found");
    }
    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// POST /api/faculty (admin, protected later)
export const createFaculty = async (req, res, next) => {
  try {
    const item = await Faculty.create(removeUndefined(pickFields(req.body)));
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// PUT /api/faculty/:id (admin, protected later)
export const updateFaculty = async (req, res, next) => {
  try {
    const item = await Faculty.findByIdAndUpdate(
      req.params.id,
      removeUndefined(pickFields(req.body)),
      { new: true, runValidators: true }
    );
    if (!item) {
      res.status(404);
      throw new Error("Faculty member not found");
    }
    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/faculty/:id (admin, protected later)
export const deleteFaculty = async (req, res, next) => {
  try {
    const item = await Faculty.findByIdAndDelete(req.params.id);
    if (!item) {
      res.status(404);
      throw new Error("Faculty member not found");
    }
    res.json({ success: true, message: "Faculty member deleted" });
  } catch (error) {
    next(error);
  }
};