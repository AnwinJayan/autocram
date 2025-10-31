const mongoose = require("mongoose");
const Section = require("./Section.js");
const { Schema } = mongoose;
const courseSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Course = mongoose.model("Course", courseSchema);
module.exports = Course;
