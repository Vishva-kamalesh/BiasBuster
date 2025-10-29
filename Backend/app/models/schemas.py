from pydantic import BaseModel
from typing import List, Dict, Any, Optional

class Span(BaseModel):
    start: int
    end: int
    term: str
    category: str
    severity: float
    replacements: List[str]

class Scores(BaseModel):
    overall: float
    by_category: Dict[str, float]
    total_biased_terms: int

class Summary(BaseModel):
    total_biased_terms: int
    recommendation: str

class AnalyzeResponse(BaseModel):
    text: str
    spans: List[Span]
    scores: Scores
    summary: Summary

class AnalyzeRequest(BaseModel):
    text: str
    language: Optional[str] = "en"
