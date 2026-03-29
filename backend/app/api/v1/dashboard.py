import random
from fastapi import APIRouter

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])

SAMPLE_TRANSACTIONS = [
    {"id": 1, "user": "Arjun Mehta", "merchant": "Reliance Digital", "loc": "Mumbai", "amount": "45,000", "risk": 8.2, "time": "2 mins ago"},
    {"id": 2, "user": "Sita Devi", "merchant": "Kirana Store", "loc": "Patna", "amount": "1,200", "risk": 1.4, "time": "5 mins ago"},
    {"id": 3, "user": "Rahul Singh", "merchant": "Amazon Pay", "loc": "Delhi", "amount": "12,500", "risk": 4.1, "time": "12 mins ago"},
    {"id": 4, "user": "Priya K", "merchant": "Jewellery Shop", "loc": "Chennai", "amount": "89,000", "risk": 9.5, "time": "15 mins ago"},
    {"id": 5, "user": "Amit Shah", "merchant": "Petrol Pump", "loc": "Ahmedabad", "amount": "3,200", "risk": 2.1, "time": "22 mins ago"},
    {"id": 6, "user": "Lakshmi Bai", "merchant": "Seeds Store", "loc": "Warangal", "amount": "4,500", "risk": 1.8, "time": "30 mins ago"},
    {"id": 7, "user": "Ravi Kumar", "merchant": "Unknown UPI", "loc": "Jamtara", "amount": "18,500", "risk": 9.1, "time": "35 mins ago"},
    {"id": 8, "user": "Meera Devi", "merchant": "Electric Bill", "loc": "Jaipur", "amount": "850", "risk": 0.9, "time": "40 mins ago"},
    {"id": 9, "user": "Suresh Rao", "merchant": "PhonePe UPI", "loc": "Hyderabad", "amount": "6,700", "risk": 3.2, "time": "55 mins ago"},
    {"id": 10, "user": "Kavita Nair", "merchant": "Milk Dairy", "loc": "Pune", "amount": "500", "risk": 0.6, "time": "1 hr ago"},
]


@router.get("/stats")
async def get_stats():
    """Live stats for the banker dashboard metric cards."""
    return {
        "transactions_today": random.randint(1200, 1500),
        "fraud_prevented": "₹2.3L",
        "avg_latency_ms": random.randint(110, 145),
        "f1_score": 94.2,
        "flagged_count": random.randint(8, 15),
    }


@router.get("/transactions")
async def get_transactions():
    """Returns sample live transaction feed for banker dashboard."""
    return SAMPLE_TRANSACTIONS
