from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    SECRET_KEY: str = "bharatlens_secret_key_change_this_in_production_32chars"
    DATABASE_URL: str = "postgresql+asyncpg://postgres:password@localhost/bharatlens"
    GROQ_API_KEY: str = ""
    GROQ_MODEL: str = "llama-3.1-70b-versatile"
    FRAUD_THRESHOLD: float = 6.0
    FRONTEND_URL: str = "http://localhost:5173"

    class Config:
        env_file = ".env"
        extra = "ignore"


settings = Settings()
