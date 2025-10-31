# autocram-express

This is the Express.js backend for the AutoCram AI-powered study suite. It acts as the main API and WebSocket server, handling user requests, file uploads, course and study session management, and communication with the FastAPI backend for AI-powered processing.

## Overview

- **Framework:** Express.js
- **Database:** MongoDB (via Mongoose)
- **Purpose:** Handles REST API, file uploads, and WebSocket proxying to FastAPI

## Key Features

- **File Uploads:** Accepts PDF uploads and forwards them to the FastAPI server for processing.
- **Course Management:** Create, list, retrieve, and delete courses and their sections.
- **Study Sessions:** Create, list, update, and delete study sessions based on course sections.
- **Evaluation:** Forwards evaluation and transcription requests to FastAPI.
- **WebSocket Proxy:** Proxies WebSocket connections to FastAPI for real-time processing.

## Main Components

### 1. Entry Point (`server.js`)

- Sets up Express app and HTTP server.
- Connects to MongoDB.
- Registers routes for uploads, courses, study sessions, evaluation, and WebSocket upgrades.

### 2. Routes

- **/upload**: Accepts PDF uploads, saves temporarily, and forwards to FastAPI `/upload` endpoint.
- **/courses**: CRUD for courses and their sections.
- **/ss**: CRUD for study sessions (user-selected sections to study).
- **/eval**: Forwards evaluation and transcription requests to FastAPI.
- **WebSocket**: Proxies WebSocket connections to FastAPI for real-time PDF processing and other tasks.

### 3. Models

- **Course**: Title of the course.
- **Section**: Belongs to a course, contains heading, summary, keypoints, questions, etc.
- **StudySession**: User's study session, tracks progress and selected sections.

### 4. Controllers

- **course-controller.js**: Logic for course and section CRUD.
- **ss-controller.js**: Logic for study session CRUD and progress updates.
- **websocket-controller.js**: Proxies WebSocket messages between client and FastAPI.

### 5. Database Connection

- **db/connect.js**: Connects to MongoDB at `mongodb://127.0.0.1:27017/autocram`.

## How It Works

1. **User uploads a PDF** via the client. The file is sent to `/upload`, which forwards it to FastAPI for processing.
2. **FastAPI processes the PDF** (splitting into sections, generating summaries, keypoints, questions) and returns the data.
3. **Course and sections are created** in MongoDB via `/courses` endpoints.
4. **User creates a study session** by selecting sections. This is managed via `/ss` endpoints.
5. **WebSocket connections** are used for real-time updates and processing, proxied to FastAPI.
6. **Evaluation** (e.g., speech-to-text, answer checking) is forwarded to FastAPI via `/eval`.

## Dependencies

- express
- mongoose
- multer
- axios
- ws
- cors
- form-data
- node-fetch

## Environment

- Expects MongoDB running locally.
- Expects FastAPI backend running on `localhost:8000`.

## Folder Structure

- `controllers/` - Route logic
- `models/` - Mongoose schemas
- `routes/` - Express routers
- `db/` - Database connection
- `uploads/` - Temporary file storage

---

This README summarizes the structure and responsibilities of the `autocram-express` module. For more details, see the code in each directory.
