
import mongoose from "mongoose";

const resultSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: true,
      trim: true
    },

    exam: {
      type: String,
      required: true,
      trim: true
    },

    score: {
      type: String,
      required: true
    },

    year: {
      type: Number,
      required: true
    },

    image: {
      type: String,
      default: ""
    },

    isSample: {
      type: Boolean,
      default: false
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Result = mongoose.model("Result", resultSchema);

export default Result;
