from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    APP_NAME: str = "BiasBuster"
    MAX_FILE_SIZE_MB: int = 10
    
    # ✅ Allowed CORS origins
    CORS_ORIGINS: List[str] = [
        "http://localhost:5173",   # Vite dev server
        "http://127.0.0.1:5173",   # Alternate localhost
        "https://your-production-domain.com"  # Replace for production
    ]

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"

settings = Settings()
