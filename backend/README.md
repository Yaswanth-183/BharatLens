# BharatLens Backend

## Folder Structure

```
bharatlens-backend/
├── main.py                   ← FastAPI entry point
├── requirements.txt          ← All dependencies
├── .env.example              ← Copy to .env and fill keys
├── api.js                    ← Copy this to your React src/services/api.js
├── frontend.env              ← Copy this to your React project root as .env
└── app/
    ├── core/
    │   └── config.py         ← Settings from .env
    ├── ml/
    │   ├── fraud_pipeline.py ← Fraud scoring logic
    │   └── credit_pipeline.py← Credit scoring logic
    ├── schemas/
    │   ├── fraud.py          ← Request/response types
    │   ├── credit.py
    │   └── chat.py
    └── api/v1/
        ├── fraud.py          ← POST /api/v1/fraud/analyze
        ├── credit.py         ← POST /api/v1/credit/score
        ├── chat.py           ← POST /api/v1/chat/message
        └── dashboard.py      ← GET  /api/v1/dashboard/stats & /transactions
```

## Setup Steps (do in order)

### 1. Create .env file
```
cp .env.example .env
```
Fill in your GROQ_API_KEY from https://console.groq.com

### 2. Create virtual environment
```
python -m venv venv
```

### 3. Activate virtual environment
Windows:
```
venv\Scripts\activate
```
Mac/Linux:
```
source venv/bin/activate
```

### 4. Install dependencies
```
pip install -r requirements.txt
```

### 5. Run the server
```
uvicorn main:app --reload --port 8000
```

### 6. Verify it works
- Health check: http://localhost:8000/health
- Swagger UI: http://localhost:8000/docs

## Connect to Frontend

1. Copy `api.js` → your React project's `src/services/api.js`
2. Copy `frontend.env` → your React project root as `.env`
3. Install axios in your React project: `npm install axios`

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET  | /health | Health check |
| POST | /api/v1/fraud/analyze | Analyze transaction for fraud |
| POST | /api/v1/credit/score | Calculate rural credit score |
| POST | /api/v1/chat/message | Vernacular chatbot (EN/HI/TA/TE) |
| GET  | /api/v1/dashboard/stats | Banker dashboard metrics |
| GET  | /api/v1/dashboard/transactions | Live transaction feed |

## Environment Variables

| Variable | Description |
|----------|-------------|
| SECRET_KEY | Random secret (min 32 chars) |
| DATABASE_URL | Neon PostgreSQL connection string |
| GROQ_API_KEY | From console.groq.com (free) |
| FRONTEND_URL | Your Vercel URL (for CORS) |
