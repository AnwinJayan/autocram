from fastapi import APIRouter, HTTPException, Request
from hf_utils import generate_text, transcribe, evaluate_recall

router = APIRouter()

@router.post("/generate")
async def generate_response(prompt: str):
    try:
        response = generate_text(prompt)
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
from fastapi import APIRouter, HTTPException

router = APIRouter()

from fastapi import APIRouter, HTTPException, Request

router = APIRouter()

@router.post("/transcribe")
async def transcribe_audio(request: Request):
    try:
        data = await request.json()  # Parse JSON request body
        file_name = data.get("file_name")  # Extract file_name

        if not file_name:
            raise HTTPException(status_code=400, detail="Missing 'file_name' in request body.")

        transcript = transcribe(file_name)
        return {"success": True, "transcription": transcript}
    
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="File not found.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")
    
@router.post("/evaluate")
async def evaluate(request: Request):
    try:
        data = await request.json()  # Parse JSON request body
        
        # Extract content and transcription
        content = data.get("content")
        transcription = data.get("transcription")

        # Check if both content and transcription are provided
        if not content or not transcription:
            raise HTTPException(status_code=400, detail="Both 'content' and 'transcription' are required.")

        # Call the evaluate function from hf_utils
        evaluation_result = evaluate_recall(content, transcription)

        return {"success": True, "evaluation": evaluation_result}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")