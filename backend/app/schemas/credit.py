from pydantic import BaseModel
from typing import Optional


class CreditInput(BaseModel):
    name: str
    state: str
    occupation: str = "Farmer"
    recharge: str = "Medium"
    bill_history: str = "Average"
    income: float = 0
    savings: float = 0
    user_id: Optional[str] = "demo_user"


class TrustStep(BaseModel):
    title: str
    subtitle: str
    points: int
    done: bool


class CreditResult(BaseModel):
    credit_score: float
    loan_eligibility: float
    loan_type: str
    trust_path: list[TrustStep]
    message: str
