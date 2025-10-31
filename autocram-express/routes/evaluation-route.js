const express = require("express");
const axios = require("axios");
const router = express.Router();

const FASTAPI_URL = "http://localhost:8000";

router.post("/process", async (req, res) => {
  try {
    const { file_name, content } = req.body;

    // Step 1: Call the transcribe API
    const transcriptionResponse = await axios.post(
      `${FASTAPI_URL}/transcribe`,
      { file_name }
    );
    if (!transcriptionResponse.data.success) {
      return res.status(400).json({ error: "Failed to transcribe" });
    }

    const transcription = transcriptionResponse.data.transcription;
    console.log(transcription, content);

    // Step 2: Call the evaluate API
    const evaluationResponse = await axios.post(`${FASTAPI_URL}/evaluate`, {
      content,
      transcription,
    });
    if (!evaluationResponse.data.success) {
      return res.status(400).json({ error: "Failed to evaluate" });
    }

    const { accuracy, missed } = evaluationResponse.data.evaluation;

    // Step 3: Send only the evaluation to the client
    return res.json({ accuracy, missed });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
