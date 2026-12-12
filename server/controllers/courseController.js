import Course from "../models/Course.js";

// Only these fields may be saved. This blocks anyone from sneaking in
// extra fields (like changing "isActive" or "_id") through the request body.
const pickFields = (body) => ({
  label: body.label,
  image: body.image,
  category: body.category,
  title: body.title,
  description: body.description,
  level: body.level,
  batch: body.batch,
  tests: body.tests,
  topics: body.topics,
  isActive: body.isActive,
});

// Removes keys whose value is undefined, so a partial update
// doesn't overwrite existing data with "undefined"
const removeUndefined = (obj) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));

// GET /api/courses  (public: only active courses)
export const getCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({ isActive: true }).sort({ createdAt: 1 });
    res.json({ success: true, count: courses.length, data: courses });
  } catch (error) {
    next(error);
  }
};

// GET /api/courses/:id  (public)
export const getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findOne({ _id: req.params.id, isActive: true });

    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    res.json({ success: true, data: course });
  } catch (error) {
    next(error);
  }
};

// POST /api/courses  (admin, to be protected later)
export const createCourse = async (req, res, next) => {
  try {
    const course = await Course.create(removeUndefined(pickFields(req.body)));
    res.status(201).json({ success: true, data: course });
  } catch (error) {
    next(error);
  }
};

// PUT /api/courses/:id  (admin, to be protected later)
export const updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      removeUndefined(pickFields(req.body)),
      { new: true, runValidators: true }
    );

    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    res.json({ success: true, data: course });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/courses/:id  (admin, to be protected later)
export const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    res.json({ success: true, message: "Course deleted" });
  } catch (error) {
    next(error);
  }
};