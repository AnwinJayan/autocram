import re
import json
import requests

# Function to generate text using a local pipe
def generate_text(prompt):
    from app import llama_pipe as pipe
    return pipe(prompt)[0]['generated_text']

# Function to process a section using the local pipe
def process_section(section):
    from app import llama_pipe as pipe
    # Extract heading and content using regex
    match = re.match(r'^(#+)\s+(.*)\n([\s\S]*)$', section.strip())
    if not match:
        return {"error": "Invalid section format"}

    level = len(match.group(1))  # Count # symbols
    heading = match.group(2).strip().strip('*')
    content = match.group(3).strip()

    # Prepare prompt
    prompt = f'''
Using the content below, perform the following:
1. Create a summary (few sentences) as "summary".
2. Condense the content into very short key points as "keypoints".
3. Generate a list of questions from the content as "questions".

### Content:
{content}

### Response Format:
Return a JSON object:
{{
    "summary": "summary",
    "keypoints": ["point 1", "point 2", ...],
    "questions": ["question 1", "question 2", ...]
}}
'''

    messages = [
        {"role": "system", "content": "You are an expert summarizer and analyzer. Respond only in JSON."},
        {"role": "user", "content": prompt}
    ]

    # Get LLM response using the local pipe
    outputs = pipe(messages, max_new_tokens=1000)
    generated_text = outputs[-1]["generated_text"][-1]["content"]
    try:
        response = json.loads(generated_text.strip('```'))
        response["heading"] = heading
        response["level"] = level
        response["original"] = content
        return response
    except json.JSONDecodeError:
        return {"error": "Invalid JSON response from model"}
    
def transcribe(file_path):
    from app import whisper_pipe  # Import the preloaded Whisper pipeline

    # Perform transcription with timestamps enabled
    result = whisper_pipe(file_path, return_timestamps=True)

    # Combine all segment texts if segments exist (for long audio)
    if "segments" in result:
        return " ".join(segment["text"] for segment in result["segments"])
    else:
        return result["text"]  # Return simple text for short audio


def transcribe(file_name):
    from app import whisper_pipe  # Import the preloaded Whisper pipeline
    import os

    file_path = f"uploads/{file_name}"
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

def evaluate_recall(content, transcription):
    print("content:", content, "\nTranscription:", transcription)
    """
    Evaluates the user's recall based on provided content and transcription.
    
    Parameters:
        task (dict): An object with two fields:
            - content (str): The study material.
            - transcription (str): What the user recalls.
    
    Returns:
        dict: A JSON object containing:
            - "accuracy": A numeric score (0-100) evaluating coverage.
            - "missed": A list of key points missed by the user.
    """
    from app import llama_pipe as pipe
    print("whattt")
    prompt = f'''
Using the study material and the user's transcription provided below, please evaluate the accuracy of the user's recall in a structured manner.

Study Material:
{content}

User's Transcription:
{transcription}

Instructions:
1. **Break down the study material** into key points or concepts. These should be the major takeaways, ideas, or facts that are crucial to the content.
2. **Analyze the transcription**:
    - For each key point, determine if it is fully recalled, partially recalled, or not mentioned at all.
    - Assign a score based on how many of the key points the user accurately recalls.
    - If the transcription is very short (less than 25% of the content), consider this when determining accuracy and adjust the score accordingly (set accuracy below 20% in this case).
3. **Determine the accuracy score**:
    - The score should be based on how much of the key information from the study material the user mentions.
    - 100 represents perfect recall (all key points included), while 0 represents no recall of any relevant points.
4. **List the missed key points**:
    - Identify 3 to 5 important key points that were missed.
    - Each missed point should be phrased concisely in 4-5 words.
    - Only list the most significant, high-level concepts the user failed to mention.
    
Return your response strictly in JSON format with exactly two keys: "accuracy" and "missed".

**Do not include any other information or explanations. The response should strictly follow this format.**

Response Format:
{{
    "accuracy": <accuracy_score>,
    "missed": [<missed_key_point_1>, <missed_key_point_2>, <missed_key_point_3>, ...]
}}

Respond only with JSON.
'''
    print("worksss")
    messages = [
        {"role": "system", "content": "You are an expert evaluator in educational content and recall analysis. Provide highly accurate assessments based solely on the given texts."},
        {"role": "user", "content": prompt}
    ]

    outputs = pipe(messages, max_new_tokens=1000)
    generated_text = outputs[-1]["generated_text"][-1]["content"]
    print(generate_text)
    try:
        response = json.loads(generated_text.strip('```'))
        return response
    except json.JSONDecodeError:
        return {"error": "Invalid JSON response from model"}
