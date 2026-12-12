import Enquiry from "../models/Enquiry.js";

// POST /api/enquiries  (public: the Admission form)
export const createEnquiry = async (req, res, next) => {
  try {
    // Whitelist: "status" is NOT accepted from the public.
    // It always starts as "Pending" (the model default).
    const { studentName, studentClass, course, branch, parentName, phone, email, note } =
      req.body;

    await Enquiry.create({
      studentName,
      studentClass,
      course,
      branch,
      parentName,
      phone,
      email,
      note,
    });

    // Reply with a short message only. Never send the saved data back to the public.
    res.status(201).json({
      success: true,
      message: "Thank you! Your enquiry has been received. We will contact you soon.",
    });
  } catch (error) {
    next(error);
  }

  
};

// GET /api/enquiries  (admin: newest first, optional ?status=Pending)
export const getEnquiries = async (req, res, next) => {
  try {
    const filter = {};
    const allowed = ["Pending", "Contacted", "Admitted", "Rejected"];
    if (allowed.includes(req.query.status)) {
      filter.status = req.query.status;
    }

    const items = await Enquiry.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: items.length, data: items });
  } catch (error) {
    next(error);
  }
};

// PUT /api/enquiries/:id  (admin: change status only)
export const updateEnquiryStatus = async (req, res, next) => {
  try {
    const item = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!item) {
      res.status(404);
      throw new Error("Enquiry not found");
    }

    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/enquiries/:id  (admin)
export const deleteEnquiry = async (req, res, next) => {
  try {
    const item = await Enquiry.findByIdAndDelete(req.params.id);

    if (!item) {
      res.status(404);
      throw new Error("Enquiry not found");
    }

    res.json({ success: true, message: "Enquiry deleted" });
  } catch (error) {
    next(error);
  }
};

// GET /api/enquiries/stats  (admin: counts for the dashboard)
export const getEnquiryStats = async (req, res, next) => {
  try {
    const rows = await Enquiry.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const stats = { Pending: 0, Contacted: 0, Admitted: 0, Rejected: 0, total: 0 };
    rows.forEach((r) => {
      stats[r._id] = r.count;
      stats.total += r.count;
    });

    res.json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};