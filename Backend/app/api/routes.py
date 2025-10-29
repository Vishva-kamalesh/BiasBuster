from fastapi import APIRouter, UploadFile, File, Form, HTTPException, Request
from fastapi.responses import JSONResponse
from app.services.file_parser import extract_text_from_upload
from app.services.bias_detector import analyze_text
from app.models.schemas import AnalyzeResponse, AnalyzeRequest
from typing import Optional

router = APIRouter()

@router.get("/health", tags=["health"])
def health():
    return {"status": "ok"}

@router.post("/analyze", response_model=AnalyzeResponse, tags=["analysis"])
async def analyze(
    request: Request,
    text: Optional[str] = Form(None),
    file: Optional[UploadFile] = File(None),
    language: Optional[str] = Form("en")
):
    """
    Accepts either JSON, form-data, or a file upload and returns bias analysis.
    """
    text_content = None

    # 1️⃣ Try to get from JSON
    if request.headers.get("content-type", "").startswith("application/json"):
        data = await request.json()
        text_content = data.get("text")
        language = data.get("language", "en")

    # 2️⃣ Or from form-data
    elif text or file:
        if file:
            try:
                text_content = await extract_text_from_upload(file)
            except Exception as e:
                raise HTTPException(status_code=400, detail=f"File parsing failed: {str(e)}")
        else:
            text_content = text

    if not text_content:
        raise HTTPException(status_code=400, detail="Provide text or file to analyze.")

    req_model = AnalyzeRequest(text=text_content, language=language)
    result = analyze_text(req_model.text, language=req_model.language)
    return JSONResponse(content=result)
