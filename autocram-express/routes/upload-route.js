const express = require("express");
const multer = require("multer");
const axios = require("axios"); // Use axios instead of fetch for better multipart handling
const fs = require("fs");
const path = require("path");
const FormData = require("form-data");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), async (req, res) => {
  console.log(req.file);
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  try {
    // Create form data
    const formData = new FormData();
    const fileStream = fs.createReadStream(req.file.path);

    // Important: Use the same field name that FastAPI expects ('file')
    formData.append("file", fileStream, {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });

    // Send to FastAPI using axios
    const response = await axios.post(
      "http://localhost:8000/upload",
      formData,
      {
        headers: {
          ...formData.getHeaders(),
        },
        maxContentLength: Infinity,
        maxBodyLength: Infinity,
      }
    );

    // Clean up temporary file
    fs.unlinkSync(req.file.path);

    // Return the FastAPI response
    res.json({ success: true, ...response.data });
  } catch (error) {
    console.error("Error details:", error.response?.data || error.message);

    // Clean up temporary file on error too
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      error: "Failed to forward file",
      details: error.response?.data || error.message,
    });
  }
});

module.exports = router;
