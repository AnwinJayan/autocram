# autocram-fastapi

This is the FastAPI backend for the AutoCram AI-powered study suite. It provides AI-powered document processing, section analysis, speech-to-text, and evaluation services. It works in tandem with the Express backend and the client app.

## Overview

- **Framework:** FastAPI (Python)
- **AI Models:** HuggingFace Transformers (Llama for text, Whisper for speech)
- **Purpose:** Handles PDF uploads, document parsing, section analysis, speech transcription, and evaluation.

## Key Features

- **File Uploads:** Receives PDF files from the Express backend and stores them locally.
- **PDF Processing:** Uses the `marker` library to convert PDFs to structured Markdown, then splits into sections.
- **Section Analysis:** Uses Llama model to generate summaries, key points, and questions for each section.
- **Speech-to-Text:** Uses Whisper model to transcribe audio files.
- **Evaluation:** Compares user answers (transcribed speech) to content for recall/accuracy.
- **WebSocket API:** Streams section processing results to the client in real time.

## Main Components

### 1. Entry Point (`app.py`)

- Loads Llama and Whisper models into memory.
- Registers routers for uploads, WebSocket, and LLM/evaluation endpoints.
- Logs all incoming HTTP requests.

### 2. Routers

- **/upload**: Receives and saves uploaded PDF files.
- **/ws/process_pdf**: WebSocket endpoint for real-time PDF section processing and streaming results.
- **/generate**: Generates text using Llama model.
- **/transcribe**: Transcribes audio using Whisper model.
- **/evaluate**: Evaluates recall/accuracy between content and transcription.

### 3. Utilities

- **hf_utils.py**: Handles Llama/Whisper inference, section analysis, transcription, and evaluation logic.
- **marker_utils.py**: Handles PDF-to-Markdown conversion and section splitting using the `marker` library.

### 4. Test Scripts

- **test/ollama_test.py**: Example for using an external Ollama server for section analysis.
- **test/whisper_test.py**: Example for testing Whisper-based transcription.

## How It Works

1. **PDF Upload:** Express backend forwards PDF to `/upload`. File is saved in `uploads/`.
2. **PDF Processing:** WebSocket `/ws/process_pdf` receives filename, processes PDF into sections, and streams each section's analysis (summary, keypoints, questions) to the client.
3. **Section Analysis:** Each section is processed by Llama to generate summary, keypoints, and questions.
4. **Speech-to-Text:** Audio files are transcribed using Whisper via `/transcribe`.
5. **Evaluation:** User's spoken answers are compared to content for recall/accuracy via `/evaluate`.

## Dependencies

- fastapi
- transformers
- marker
- torch
- uvicorn
- requests

## Folder Structure

- `routes/` - API and WebSocket routers
- `uploads/` - Uploaded files
- `test/` - Test scripts for LLM and Whisper
- `hf_utils.py` - Llama/Whisper utilities
- `marker_utils.py` - PDF/Markdown utilities

---

This README summarizes the structure and responsibilities of the `autocram-fastapi` module. For more details, see the code in each directory.
