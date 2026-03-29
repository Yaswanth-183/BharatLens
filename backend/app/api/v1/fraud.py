from fastapi import APIRouter
from app.schemas.fraud import TransactionInput, FraudResult
from app.ml.fraud_pipeline import fraud_pipeline

router = APIRouter(prefix="/fraud", tags=["Fraud Detection"])


@router.post("/analyze", response_model=FraudResult)
async def analyze_transaction(txn: TransactionInput):
    """
    Analyze a UPI transaction for fraud risk.
    Returns risk score (0-10), radar breakdown, and SHAP-style explanations.
    """
    result = fraud_pipeline.predict(txn.model_dump())
    return result
