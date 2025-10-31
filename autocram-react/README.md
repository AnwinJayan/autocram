# autocram-react

This is the React frontend for the AutoCram AI-powered study suite. It provides a modern, interactive user interface for uploading study materials, creating courses, managing study sessions, and interacting with AI-generated content.

## Overview

- **Framework:** React (with Vite)
- **Styling:** Tailwind CSS (utility classes)
- **Purpose:** User-facing web app for all study suite features

## Key Features

- **Dashboard:** View, create, and delete courses and study sessions
- **Course Creation:** Upload PDF notes, process them into sections via backend, and create new courses
- **Study Sessions:** Select topics/sections from courses to create personalized study sessions
- **Interactive Slides:** View course sections and study session content as slides, with summaries, key points, and questions
- **Speech Evaluation:** Record answers and get AI-powered feedback on recall/accuracy
- **Real-time Updates:** Uses WebSockets for real-time PDF processing feedback
- **Alerts:** Context-based alert system for user feedback

## Main Components

- `src/App.jsx`: Main app, sets up routes and context
- `src/pages/`: Page-level components for dashboard, course creation, study session creation, course view, and study session play
- `src/components/`: UI components for slides, alerts, evaluation, etc.
- `src/context/AlertContext.jsx`: Provides global alert system

## How It Works

1. **User uploads a PDF** to create a course. The file is sent to the Express backend, which forwards it to FastAPI for processing.
2. **Sections are streamed back** via WebSocket and displayed in real time. User can review and save as a course.
3. **User creates a study session** by selecting topics/sections from a course.
4. **During study sessions**, users can view slides, see summaries/key points/questions, and test themselves with speech input.
5. **Speech answers are evaluated** by the backend and feedback is shown in the UI.

## Folder Structure

- `src/pages/` - Main app pages (dashboard, create/view course, create/play study session)
- `src/components/` - Reusable UI components (slides, alerts, evaluation, etc.)
- `src/context/` - Context providers (alerts)
- `src/assets/` - Static assets

## Backend Interaction

- **API Base:** `http://localhost:5000` (Express backend)
- **WebSocket:** `ws://localhost:5000/ws/process_pdf` (for real-time PDF processing)

---

This README summarizes the structure and responsibilities of the `autocram-react` module. For more details, see the code in each directory.
