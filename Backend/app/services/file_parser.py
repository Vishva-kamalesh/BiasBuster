import tempfile
from fastapi import UploadFile
import fitz  # pymupdf
import docx
import os

ALLOWED_CONTENT_TYPES = {
    "text/plain": ".txt",
    "application/pdf": ".pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
    "application/msword": ".doc"
}

async def extract_text_from_upload(file: UploadFile) -> str:
    """
    Save UploadFile to a temp file and extract text according to file type.
    Supports .txt, .pdf, .docx (basic).
    """
    suffix = os.path.splitext(file.filename)[1].lower()
    if not suffix:
        # fall back to content-type
        suffix = ALLOWED_CONTENT_TYPES.get(file.content_type, "")
    if suffix not in [".txt", ".pdf", ".docx", ".doc"]:
        # try to accept plain text too
        if file.content_type in ALLOWED_CONTENT_TYPES:
            suffix = ALLOWED_CONTENT_TYPES[file.content_type]
        else:
            raise ValueError("Unsupported file type")

    # write to temp file
    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
        body = await file.read()
        tmp.write(body)
        tmp_path = tmp.name

    try:
        if suffix == ".txt":
            text = _read_txt(tmp_path)
        elif suffix == ".pdf":
            text = _read_pdf(tmp_path)
        elif suffix in [".docx", ".doc"]:
            text = _read_docx(tmp_path)
        else:
            text = _read_txt(tmp_path)
    finally:
        try:
            os.remove(tmp_path)
        except Exception:
            pass

    return text

def _read_txt(path: str) -> str:
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        return f.read()

def _read_docx(path: str) -> str:
    doc = docx.Document(path)
    paragraphs = [p.text for p in doc.paragraphs if p.text]
    return "\n".join(paragraphs)

def _read_pdf(path: str) -> str:
    text_chunks = []
    doc = fitz.open(path)
    for page in doc:
        text = page.get_text("text")
        if text:
            text_chunks.append(text)
    return "\n".join(text_chunks)
