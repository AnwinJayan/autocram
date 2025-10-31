const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const sectionSchema = new Schema({
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  siNo: {
    type: Number,
    required: true,
    min: 0,
  },
  heading: {
    type: String,
    required: true,
    trim: true,
    minlength: 1,
  },
  level: {
    type: Number,
    required: true,
    min: 0,
  },
  original: {
    type: String,
    required: true,
    trim: true,
    minlength: 1,
  },
  summary: {
    type: String,
    required: true,
    trim: true,
    minlength: 1,
  },
  keypoints: [
    {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
    },
  ],
  questions: [
    {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
    },
  ],
});

const Section = mongoose.model("Section", sectionSchema);
module.exports = Section;
