from fastapi import APIRouter, UploadFile, File, HTTPException
import uuid
import shutil
import os

router = APIRouter()

# Ensure uploads directory exists
os.makedirs("uploads", exist_ok=True)

@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    try:
        print(f"🔹 Receiving file: {file.filename}")

        # Generate a unique filename
        unique_filename = f"{uuid.uuid4()}_{file.filename}"
        file_path = f"uploads/{unique_filename}"

        # Save file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        return {"message": "File saved", "filename": unique_filename}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"File upload error: {str(e)}")
