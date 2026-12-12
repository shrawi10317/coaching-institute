
import mongoose from "mongoose";

const facultySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    designation: {
      type: String,
      required: true,
      trim: true
    },

    image: {
      type: String,
      default: ""
    },

    initials: {
      type: String,
      required: true,
      trim: true
    },

    subject: {
      type: String,
      required: true
    },

    experience: {
      type: String,
      required: true
    },

    classes: {
      type: String,
      required: true
    },

    qualification: {
      type: String,
      default: ""
    },

    bio: {
      type: String,
      required: true
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Faculty = mongoose.model("Faculty", facultySchema);

export default Faculty;
