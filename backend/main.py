# Load environment variables first
from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
import tempfile
from typing import List
import json
from pydantic import BaseModel, EmailStr

from services.whisper_service import transcribe_audio
from services.document_parser import parse_document
from services.llm_service import extract_actions
from services.email_service import send_email

app = FastAPI(title="Meeting Assistant API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Audio file extensions
AUDIO_EXTENSIONS = {".mp3", ".wav", ".m4a", ".mpeg", ".mpga", ".webm"}
# Document file extensions
DOCUMENT_EXTENSIONS = {".txt", ".pdf", ".docx"}


class ActionItem(BaseModel):
    owner: str
    task: str


class ExtractResponse(BaseModel):
    actions: List[ActionItem]


class EmailRequest(BaseModel):
    emails: List[EmailStr]
    actions: List[ActionItem]


class TextExtractRequest(BaseModel):
    text: str


@app.get("/")
async def root():
    return {"message": "Meeting Assistant API is running"}


@app.post("/extract", response_model=ExtractResponse)
async def extract_actions_from_file(file: UploadFile = File(...)):
    """
    Extract action items from uploaded file (transcript or audio).
    """
    try:
        # Get file extension
        file_ext = os.path.splitext(file.filename)[1].lower()
        
        # Validate file type
        if file_ext not in AUDIO_EXTENSIONS and file_ext not in DOCUMENT_EXTENSIONS:
            raise HTTPException(
                status_code=400,
                detail=f"Unsupported file type. Supported: {', '.join(AUDIO_EXTENSIONS | DOCUMENT_EXTENSIONS)}"
            )
        
        # Save uploaded file temporarily
        with tempfile.NamedTemporaryFile(delete=False, suffix=file_ext) as tmp_file:
            content = await file.read()
            tmp_file.write(content)
            tmp_path = tmp_file.name
        
        try:
            # Process file based on type
            if file_ext in AUDIO_EXTENSIONS:
                # Transcribe audio using Whisper
                transcript = transcribe_audio(tmp_path)
            else:
                # Parse document
                transcript = parse_document(tmp_path, file_ext)
            
            if not transcript or not transcript.strip():
                raise HTTPException(
                    status_code=400,
                    detail="Could not extract text from the file. Please ensure the file contains readable content."
                )
            
            # Extract actions using LLM
            actions_data = extract_actions(transcript)
            
            # Parse and validate response
            if isinstance(actions_data, str):
                actions_data = json.loads(actions_data)
            
            # Ensure proper format
            if "actions" not in actions_data:
                raise HTTPException(
                    status_code=500,
                    detail="Invalid response format from LLM"
                )
            
            # Convert to response model
            actions = [ActionItem(**action) for action in actions_data["actions"]]
            
            return ExtractResponse(actions=actions)
        
        finally:
            # Clean up temporary file
            if os.path.exists(tmp_path):
                os.unlink(tmp_path)
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error processing file: {str(e)}"
        )


@app.post("/extract-text", response_model=ExtractResponse)
async def extract_actions_from_text(request: TextExtractRequest):
    """
    Extract action items from plain text transcript.
    """
    try:
        if not request.text or not request.text.strip():
            raise HTTPException(
                status_code=400,
                detail="Text cannot be empty"
            )
        
        # Extract actions using LLM
        actions_data = extract_actions(request.text)
        
        # Parse and validate response
        if isinstance(actions_data, str):
            actions_data = json.loads(actions_data)
        
        # Ensure proper format
        if "actions" not in actions_data:
            raise HTTPException(
                status_code=500,
                detail="Invalid response format from LLM"
            )
        
        # Convert to response model
        actions = [ActionItem(**action) for action in actions_data["actions"]]
        
        return ExtractResponse(actions=actions)
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error processing text: {str(e)}"
        )


@app.post("/email")
async def send_action_items_email(request: EmailRequest):
    """
    Send extracted action items via email.
    """
    try:
        result = send_email(request.emails, request.actions)
        return {"success": True, "message": f"Email sent successfully to {len(request.emails)} recipient(s)"}
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error sending email: {str(e)}"
        )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

