const StudySession = require("../models/StudySession");

exports.createStudySession = async (req, res) => {
  try {
    const newStudySession = await StudySession.create(req.body);
    res.status(201).json(newStudySession);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getAllStudySessions = async (req, res) => {
  try {
    const studySessions = await StudySession.find(
      {},
      { _id: 1, title: 1, progress: 1, createdAt: 1, updatedAt: 1 }
    );
    res.json(studySessions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getSectionsBySs = async (req, res) => {
  try {
    const studySession = await StudySession.findById(req.params.studySessionId); //.populate("sections");
    if (!studySession) {
      return res.status(404).json({ message: "Study session not found" });
    }
    res.json(studySession);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteStudySession = async (req, res) => {
  try {
    const studySession = await StudySession.findByIdAndDelete(
      req.params.studySessionId
    );
    if (!studySession) {
      return res.status(404).json({ message: "Study session not found" });
    }
    res.json({ message: "Study session deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProgress = async (req, res) => {
  try {
    const studySessionId = req.params.studySessionId;
    const progress = req.body.progress;

    if (isNaN(progress)) {
      return res.status(400).json({ message: "Invalid progress value" });
    }

    const updatedStudySession = await StudySession.findByIdAndUpdate(
      studySessionId,
      { progress },
      { new: true, runValidators: true }
    );

    if (!updatedStudySession) {
      return res.status(404).json({ message: "Study session not found" });
    }

    res.json(updatedStudySession);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
