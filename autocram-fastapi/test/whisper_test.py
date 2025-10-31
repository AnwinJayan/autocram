from transformers import pipeline

whisper_model_id="openai/whisper-small"
whisper_pipe = pipeline("automatic-speech-recognition", model=whisper_model_id)

def transcribe(file_path):
    # from app import whisper_pipe  # Import the preloaded Whisper pipeline
    import os

    # Check if the file exists
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"File not found: {file_path}")

    try:
        # Perform transcription with timestamps enabled
        result = whisper_pipe(file_path, return_timestamps=True)

        # Check if result is valid
        if not result or ("text" not in result and "segments" not in result):
            raise ValueError("Invalid transcription result.")

        # Combine all segment texts if available
        transcript = " ".join(segment["text"] for segment in result["segments"]) if "segments" in result else result["text"]

        return transcript

    except Exception as e:
        return f"Error during transcription: {str(e)}"

    finally:
        # Delete the file after transcription
        try:
            os.remove(file_path)
        except Exception as e:
            print(f"Warning: Could not delete file {file_path}. Error: {str(e)}")

print(transcribe("uploads/inputAudio1.wav"))