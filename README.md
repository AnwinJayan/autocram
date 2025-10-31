# AutoCram: AI-Powered Study Suite

AutoCram is a local-first, privacy-focused study suite that uses AI to turn your notes (PDFs) into interactive, digestible study material. Upload your subject notes, and AutoCram will break them into sections, generate summaries, key points, and questions for each section, and let you create personalized study sessions. Test your recall with speech input and get instant feedback—all on your own machine. No data leaves your device.

---

## Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Usage Guide](#usage-guide)
- [Development](#development)
- [License](#license)

---

## Features

- **PDF Upload & Parsing:** Upload your notes and have them split into logical, AI-detected sections.
- **AI Summaries & Questions:** Each section gets an AI-generated summary, key points, and practice questions (using Llama 3).
- **Course & Session Management:** Organize your material into courses and create custom study sessions from any combination of topics.
- **Interactive Slides:** Study with a clean, slide-based interface, with tabbed views for original content, summary, key points, and questions.
- **Speech Evaluation:** Answer questions out loud and get instant AI-powered feedback on your recall (using Whisper for speech-to-text).
- **Real-Time Processing:** See PDF processing progress live as sections are generated.
- **Local-First:** All processing happens on your machine—no cloud required, no data leaves your device.

---

## Architecture & Data Flow

<p align="center" style="padding: 20px; background-color: white;">
        <img src="assets/fastapiArch(1).png" alt="Course List" style="width:60%; min-width:320px; max-width:900px;" />
</p>

- **React Frontend:** Modern UI for uploading, studying, and managing sessions. Communicates with Express via REST and WebSocket.
- **Express Backend:** Handles API requests, file uploads, WebSocket proxying, and database operations. Forwards heavy AI tasks to FastAPI.
- **FastAPI AI Backend:** Runs HuggingFace models (Llama 3 for text, Whisper for speech) for document parsing, summarization, and evaluation.
- **MongoDB:** Stores courses, sections, and study sessions.

**Typical Flow:**

1. User uploads a PDF via the frontend.
2. Express receives and forwards the file to FastAPI for parsing and sectioning.
3. FastAPI processes the PDF, generates AI summaries, key points, and questions, and streams results back via WebSocket.
4. User reviews and saves the course; data is stored in MongoDB.
5. User creates study sessions, studies with slides, and tests recall with speech input.

---

## Screenshots

<p align="center">
        <b>Course List (Dashboard)</b><br>
        <img src="assets/courseslist.png" alt="Course List" style="width:60%; min-width:320px; max-width:900px;" />
</p>

<p align="center">
        <b>Upload PDF File</b><br>
        <img src="assets/uploadfile.png" alt="Upload PDF" style="width:60%; min-width:320px; max-width:900px;" />
</p>

<p align="center">
        <b>PDF Processing Progress</b><br>
        <img src="assets/pdfprocessing.png" alt="PDF Processing" style="width:60%; min-width:320px; max-width:900px;" />
</p>

<p align="center">
        <b>Create Study Session</b><br>
        <img src="assets/createStudySession.png" alt="Create Study Session" style="width:60%; min-width:320px; max-width:900px;" />
</p>

<p align="center">
        <b>Study Session List</b><br>
        <img src="assets/studysessionlist.png" alt="Study Session List" style="width:60%; min-width:320px; max-width:900px;" />
</p>

<p align="center">
        <b>Study Session (Slide View)</b><br>
        <img src="assets/studysession.png" alt="Study Session Slide" style="width:60%; min-width:320px; max-width:900px;" />
</p>

<p align="center">
        <b>Speech Evaluation</b><br>
        <img src="assets/RecallEvaluation.png" alt="Speech Evaluation Modal" style="width:60%; min-width:320px; max-width:900px;" />
</p>

<p align="center">
        <b>Evaluation Result</b><br>
        <img src="assets/recallEvalResults.png" alt="Evaluation Result" style="width:60%; min-width:320px; max-width:900px;" />
</p>

---

## Getting Started

### Prerequisites

- Node.js (for Express and React)
- Python 3.10+ (for FastAPI and AI models)
- MongoDB (local instance)
- Sufficient RAM/GPU for running Llama and Whisper models

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/autocram.git
cd autocram
```

### 2. Setup and Run Each Module

#### Start MongoDB Locally

Make sure you have MongoDB installed and running on your machine. You can start MongoDB with:

```bash
# On most systems:
mongod
# Or, if using a service manager:
sudo service mongod start
```

#### Express Backend

```bash
cd autocram-express
npm install
npm start # or yarn start
```

#### FastAPI AI Backend

```bash
cd ../autocram-fastapi
pip install -r requirements.txt
# Start the FastAPI server using uvicorn (recommended):
uvicorn app:app --host 0.0.0.0 --port 8000 --reload
```

> **Note:** You may need to activate your Python environment before running the above command.

#### React Frontend

```bash
cd ../autocram-react
npm install
npm run dev
```

---

## Project Structure

- `autocram-express/` — Express.js backend (API, uploads, DB, WebSocket proxy)
- `autocram-fastapi/` — FastAPI backend (AI models, PDF/Audio processing)
- `autocram-react/` — React frontend (UI, user flows)

---

## Usage Guide

### Example Workflow

1. **Start all three modules** (see above).
2. **Open the React frontend** (usually at `http://localhost:5173`).
3. **Upload a PDF** to create a new course. The app will process and display sections in real time, with progress feedback.
4. **Review and save the course**. Each section will have an AI-generated summary, key points, and questions.
5. **Create a study session** by selecting topics/sections from your courses.
6. **Study interactively**: View slides, summaries, key points, and questions. Use the speech evaluation feature to test your recall. Get instant feedback and track your progress.

## Technical Details

### AI Models

- **Llama 3** (via HuggingFace Transformers): Used for summarization, key point extraction, and question generation.
- **Whisper** (via HuggingFace Transformers): Used for speech-to-text and answer evaluation.

### Key Endpoints

- `POST /upload` (Express): Upload a PDF, which is forwarded to FastAPI for processing.
- `WS /ws/process_pdf` (Express → FastAPI): Real-time streaming of section processing results.
- `POST /courses` (Express): Save a new course and its sections.
- `POST /ss` (Express): Create a new study session.
- `POST /eval/process` (Express → FastAPI): Evaluate spoken answers against content.

### Security & Privacy

- All processing is local. No data is sent to any cloud service.
- MongoDB stores all user data locally.

### Troubleshooting

- **Models are slow to load:** First-time model downloads can take several minutes and require a good internet connection and sufficient RAM/disk space.
- **WebSocket errors:** Ensure all modules are running and ports are not blocked by firewalls.
- **Speech evaluation not working:** Check microphone permissions and browser compatibility.

> **AutoCram is designed for local, private study. No data leaves your machine.**
