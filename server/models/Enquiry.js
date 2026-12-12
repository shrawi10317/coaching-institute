import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
      maxlength: 100
    },

    studentClass: {
      type: String,
      required: [true, "Class is required"],
      trim: true
    },

    course: {
      type: String,
      required: [true, "Course is required"],
      trim: true
    },

    branch: {
      type: String,
      required: [true, "Branch is required"],
      trim: true
    },

    parentName: {
      type: String,
      required: [true, "Parent name is required"],
      trim: true,
      maxlength: 100
    },

    phone: {
      type: String,
      required: [true, "Mobile number is required"],
      trim: true,
      match: [/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"]
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
      maxlength: 120,
      match: [/^\S+@\S+\.\S+$/, "Enter a valid email address"]
    },

    note: {
      type: String,
      trim: true,
      default: "",
      maxlength: 1000
    },

    status: {
      type: String,
      enum: ["Pending", "Contacted", "Admitted", "Rejected"],
      default: "Pending"
    }
  },
  { timestamps: true }
);

const Enquiry = mongoose.model("Enquiry", enquirySchema);

export default Enquiry;