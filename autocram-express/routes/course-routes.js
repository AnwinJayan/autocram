const express = require("express");
const router = express.Router();
const {
  createCourse,
  getCourses,
  getCourseById,
  getSectionsByCourseId,
  getSectionById,
  getSectionsList,
  deleteCourse,
} = require("../controllers/course-controller");

router.post("/", createCourse);
router.get("/", getCourses);
router.get("/:courseId", getCourseById);
router.get("/sectionsByCourse/:courseId", getSectionsByCourseId);
router.get("/sections/:sectionId", getSectionById);
router.get("/sections/list/:courseId", getSectionsList);
router.delete("/:courseId", deleteCourse);

module.exports = router;
