import Result from "../models/Result.js";

const pickFields = (b) => ({
  studentName: b.studentName,
  exam: b.exam,
  score: b.score,
  year: b.year,
  image: b.image,
  isSample: b.isSample,
  isActive: b.isActive,
});

const removeUndefined = (obj) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));

// GET /api/results (public: newest year first)
export const getResults = async (req, res, next) => {
  try {
    const items = await Result.find({ isActive: true }).sort({ year: -1, createdAt: -1 });
    res.json({ success: true, count: items.length, data: items });
  } catch (error) {
    next(error);
  }
};

// GET /api/results/:id (public)
export const getResultById = async (req, res, next) => {
  try {
    const item = await Result.findOne({ _id: req.params.id, isActive: true });
    if (!item) {
      res.status(404);
      throw new Error("Result not found");
    }
    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// POST /api/results (admin, protected later)
export const createResult = async (req, res, next) => {
  try {
    const item = await Result.create(removeUndefined(pickFields(req.body)));
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// PUT /api/results/:id (admin, protected later)
export const updateResult = async (req, res, next) => {
  try {
    const item = await Result.findByIdAndUpdate(
      req.params.id,
      removeUndefined(pickFields(req.body)),
      { new: true, runValidators: true }
    );
    if (!item) {
      res.status(404);
      throw new Error("Result not found");
    }
    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/results/:id (admin, protected later)
export const deleteResult = async (req, res, next) => {
  try {
    const item = await Result.findByIdAndDelete(req.params.id);
    if (!item) {
      res.status(404);
      throw new Error("Result not found");
    }
    res.json({ success: true, message: "Result deleted" });
  } catch (error) {
    next(error);
  }
};