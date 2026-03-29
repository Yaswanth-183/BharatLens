from fastapi import APIRouter
from app.schemas.credit import CreditInput, CreditResult
from app.ml.credit_pipeline import credit_pipeline

router = APIRouter(prefix="/credit", tags=["Credit Scoring"])


@router.post("/score", response_model=CreditResult)
async def get_credit_score(data: CreditInput):
    """
    Calculate alternative credit score for rural users.
    Uses mobile recharge, bills, income, and savings as signals.
    """
    result = credit_pipeline.predict(data.model_dump())
    return result
