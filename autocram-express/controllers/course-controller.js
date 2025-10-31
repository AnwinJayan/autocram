const Course = require("../models/Course");
const Section = require("../models/Section");

exports.createCourse = async (req, res) => {
  try {
    const { course, sections } = req.body;
    if (!sections.length) throw new Error();
    // Create new course
    const newCourse = new Course({ title: course.title });
    await newCourse.save();

    // Create sections for the course
    for (const section of sections) {
      const newSection = new Section({
        courseId: newCourse._id,
        siNo: section.siNo,
        heading: section.heading,
        level: section.level,
        original: section.original,
        summary: section.summary,
        keypoints: section.keypoints,
        questions: section.questions,
      });
      await newSection.save();
    }

    res.status(201).json({ message: "Course created successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json(courses);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getCourseById = async (req, res) => {
  try {
    const courseId = req.params.courseId;
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.status(200).json(course);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getSectionsByCourseId = async (req, res) => {
  try {
    const courseId = req.params.courseId;
    const sections = await Section.find({ courseId });
    res.status(200).json(sections);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getSectionById = async (req, res) => {
  try {
    const sectionId = req.params.sectionId;
    const section = await Section.findById(sectionId);
    if (!section) {
      return res.status(404).json({ message: "Section not found" });
    }
    res.status(200).json(section);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getSectionsList = async (req, res) => {
  try {
    const courseId = req.params.courseId;
    const sections = await Section.find(
      { courseId },
      { _id: 1, heading: 1, level: 1 }
    );
    res.status(200).json(sections);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const courseId = req.params.courseId;
    await Course.deleteOne({ _id: courseId });
    await Section.deleteMany({ courseId });
    res
      .status(200)
      .json({ message: "Course and its sections deleted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
