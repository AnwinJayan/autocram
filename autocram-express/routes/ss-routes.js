const express = require("express");
const router = express.Router();
const {
  createStudySession,
  getAllStudySessions,
  getSectionsBySs,
  deleteStudySession,
  updateProgress,
} = require("../controllers/ss-controller");

router.post("/", createStudySession);
router.get("/", getAllStudySessions);
router.get("/sections/:studySessionId", getSectionsBySs);
router.delete("/:studySessionId", deleteStudySession);
router.put("/update-progress/:studySessionId", updateProgress);

module.exports = router;
