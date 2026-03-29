from pydantic import BaseModel
from typing import Optional


class ChatInput(BaseModel):
    message: str
    language: str = "en"
    user_id: Optional[str] = "demo_user"
    credit_score: Optional[float] = None
    loan_amount: Optional[float] = None


class ChatResult(BaseModel):
    response: str
    language: str
