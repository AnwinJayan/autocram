const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const studySessionSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    progress: {
      type: Number,
      default: 0,
    },
    sections: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Section",
        required: true,
      },
    ],
  },
  { timestamps: true }
);

const StudySession = mongoose.model("StudySession", studySessionSchema);
module.exports = StudySession;
