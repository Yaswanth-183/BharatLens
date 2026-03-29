from pydantic import BaseModel
from typing import Optional


class TransactionInput(BaseModel):
    amount: float
    upi_id: str
    location: str
    device: str = "Android"
    user_id: Optional[str] = "demo_user"


class RadarScores(BaseModel):
    location: float
    velocity: float
    device: float
    behavior: float
    time: float
    network: float


class ShapFactor(BaseModel):
    label: str
    impact: float


class FraudResult(BaseModel):
    risk_score: float
    is_fraud: bool
    status: str
    confidence: float
    radar: RadarScores
    shap_factors: list[ShapFactor]
    explanation: str
