# 🔍 BharatLens — AI-Powered Financial Fraud Detection & Rural Credit Scoring

<div align="center">

![BharatLens Banner](https://img.shields.io/badge/BharatLens-AI%20FinTech-1D9E75?style=for-the-badge&logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.111-009688?style=for-the-badge&logo=fastapi)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![LLaMA](https://img.shields.io/badge/LLaMA%203.1-70B-FF6B35?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

**Making India's Financial System Safer and More Inclusive Through GenAI**

[Live Demo](#) · [Backend API Docs](#api-endpoints) · [Report Bug](#) · [Request Feature](#)

</div>

---

## 📌 The Problem

India's digital payment boom created two simultaneous crises:

| Problem | Scale |
|---|---|
| UPI fraud losses annually | ₹2.5 lakh crore |
| Indians with no formal credit history | 500 million+ |
| Active UPI users with no fraud protection | 300 million+ |
| Rural citizens rejected by banks despite being creditworthy | 85% of rural India |

Existing fraud systems are rule-based and slow — they flag transactions after the money is gone and give no explanation of *why*. Existing credit scoring uses CIBIL, which excludes anyone who has never taken a formal loan. **No unified AI solution addresses both problems together.**

---

## 💡 The Solution

BharatLens is a full-stack AI platform with **three core modules**:

### 🛡️ 1. Real-Time Fraud Detection
- Analyzes every UPI transaction across 6 risk dimensions: Location, Velocity, Device, Behavior, Time, Network
- Returns a **composite risk score (0–10)** in under 500ms
- **Explainable AI (XAI)** — SHAP-style factor breakdown tells bankers *why* a transaction is risky, not just *that* it is
- Interactive radar chart visualization for instant pattern recognition

### 🌾 2. Alternative Credit Scoring
- Scores rural users using **non-traditional signals**: mobile recharge consistency, utility bill payments, agricultural purchase cycles, savings behavior
- No CIBIL score required — designed for 500M+ unbanked Indians
- Returns a **300–850 score** (same scale as CIBIL) + loan eligibility + loan type recommendation
- Visual **Trust Path** showing step-by-step how to improve the score

### 🗣️ 3. Vernacular AI Chatbot
- Powered by **LLaMA 3.1 70B via Groq** — sub-second responses
- Supports **English, Hindi (हिन्दी), Tamil (தமிழ்), Telugu (తెలుగు)**
- Context-aware — knows the user's credit score and transaction history
- **Voice input** via Web Speech Recognition API in the user's native language

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────┐
│                  FRONTEND (Vercel)                   │
│  React 18 + Vite · Tailwind CSS · Framer Motion     │
│  Recharts · i18next · Zustand · React Router v6      │
├──────────────────┬──────────────────────────────────┤
│   Banker View    │          Rural View               │
│  Command Center  │    Mobile-first · Vernacular      │
│  Fraud Monitor   │    Trust Score · Loan Eligibility │
└────────┬─────────┴──────────────┬───────────────────┘
         │         REST API        │
         ▼                         ▼
┌─────────────────────────────────────────────────────┐
│                 BACKEND (Railway)                    │
│              FastAPI · Python 3.11                   │
├──────────────┬──────────────┬───────────────────────┤
│ Fraud Engine │Credit Engine │   Chat Agent           │
│ Rule-based   │ Alt. signals │ LangChain + Groq       │
│ SHAP XAI     │ XGBoost-ready│ LLaMA 3.1 70B         │
└──────────────┴──────┬───────┴───────────────────────┘
                       │
         ┌─────────────┼─────────────┐
         ▼             ▼             ▼
    Neon DB       Upstash Redis   Groq API
   PostgreSQL     Rate limiting   LLaMA 3.1
   (Free tier)    (Free tier)    (Free tier)
```

---

## 🎯 Dual Interface Design

### 👔 Banker / NBFC View
- Live transaction feed with real-time risk scores
- Click any transaction → side panel with full SHAP explanation
- Radar chart showing which of 6 dimensions triggered the alert
- Block / Allow actions with audit trail
- Deep Analyze mode — submit any transaction for full AI analysis
- Search, filter by risk level, refresh on demand

### 🌱 Rural User View
- Mobile-first, large touch targets, high contrast
- Greeting in the user's selected language
- Trust Score ring — visual progress toward credit eligibility
- Pre-approved loan card with one-tap Apply
- Transaction safety feed — each payment marked Safe or Flagged
- AI assistant button → opens vernacular chatbot

---

## 🛠️ Tech Stack

### Frontend
| Tool | Purpose |
|---|---|
| React 18 + Vite | UI framework, fast HMR |
| Tailwind CSS | Utility-first styling, dark mode |
| Framer Motion | Page transitions, animations |
| Recharts | Radar chart, data visualization |
| Zustand | Global state (auth, role, language) |
| React Router v6 | Protected role-based routing |
| i18next | EN / HI / TA / TE translations |
| React Speech Recognition | Voice input in native language |
| Axios | HTTP client with interceptors |

### Backend
| Tool | Purpose |
|---|---|
| FastAPI | REST API, async, auto Swagger docs |
| Pydantic v2 | Request/response type validation |
| LangChain + LangGraph | LLM orchestration pipeline |
| Groq (LLaMA 3.1 70B) | Vernacular chatbot inference |
| SQLAlchemy async | Database ORM |
| Neon PostgreSQL | Serverless database |
| Upstash Redis | Rate limiting, caching |

### Infrastructure (All Free Tier)
| Service | Usage |
|---|---|
| Vercel | Frontend hosting, CDN |
| Railway | Backend hosting, auto-deploy |
| Neon.tech | PostgreSQL serverless DB |
| Upstash | Redis serverless |
| Groq Console | LLM API — 14,400 req/day free |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- Python 3.11+
- Git

### 1. Clone the repository
```bash
git clone https://github.com/Yaswanth-183/BharatLens.git
cd bharatlens
```

### 2. Backend setup
```bash
cd bharatlens-backend

# Create and activate virtual environment
python -m venv venv

# Windows
venv\Scripts\activate
# Mac/Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env and add your GROQ_API_KEY from https://console.groq.com
```

### 3. Run the backend
```bash
uvicorn main:app --reload --port 8000
```
- Health check: http://localhost:8000/health
- Swagger UI: http://localhost:8000/docs

### 4. Frontend setup
```bash
cd bharatlens-frontend

# Install dependencies
npm install

# Configure environment
echo "VITE_API_URL=http://localhost:8000" > .env
```

### 5. Run the frontend
```bash
npm run dev
```
Open http://localhost:5173

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Service health check |
| POST | `/api/v1/fraud/analyze` | Analyze transaction for fraud risk |
| POST | `/api/v1/credit/score` | Calculate alternative credit score |
| POST | `/api/v1/chat/message` | Vernacular chatbot (EN/HI/TA/TE) |
| GET | `/api/v1/dashboard/stats` | Live banker dashboard metrics |
| GET | `/api/v1/dashboard/transactions` | Live transaction feed |

### Sample: Fraud Analysis Request
```json
POST /api/v1/fraud/analyze
{
  "amount": 18500,
  "upi_id": "unknown@ybl",
  "location": "Jamtara",
  "device": "Unknown Device",
  "user_id": "user_001"
}
```

### Sample: Fraud Analysis Response
```json
{
  "risk_score": 8.4,
  "is_fraud": true,
  "status": "High Risk",
  "confidence": 98.4,
  "radar": {
    "location": 9.1, "velocity": 3.2, "device": 7.8,
    "behavior": 7.2, "time": 2.1, "network": 3.5
  },
  "shap_factors": [
    { "label": "Jamtara — unusual area", "impact": 9.1 },
    { "label": "Unverified device: Unknown Device", "impact": 7.8 },
    { "label": "High transaction amount ₹18,500", "impact": 7.2 }
  ],
  "explanation": "This transaction of ₹18,500 shows elevated risk. Top signal: Jamtara — unusual area."
}
```

### Sample: Credit Score Request
```json
POST /api/v1/credit/score
{
  "name": "Lakshmi Bai",
  "state": "Telangana",
  "occupation": "Farmer",
  "recharge": "High",
  "bill_history": "Good",
  "income": 15000,
  "savings": 8000
}
```

---

## 📁 Project Structure

```
bharatlens/
├── bharatlens-frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   └── Navbar.jsx          # Role-aware navigation
│   │   │   ├── shared/
│   │   │   │   └── LanguageToggle.jsx  # EN/HI/TA/TE switcher
│   │   │   ├── Chatbot.jsx             # Vernacular AI chatbot
│   │   │   └── TransactionDetails.jsx  # SHAP explanation panel
│   │   ├── pages/
│   │   │   ├── Login.jsx               # Role + language selection
│   │   │   ├── BankerDashboard.jsx     # Command center
│   │   │   ├── RuralDashboard.jsx      # Mobile-first rural UI
│   │   │   ├── Analyze.jsx             # Fraud simulator
│   │   │   └── CreditScore.jsx         # 4-step credit form
│   │   ├── store/
│   │   │   └── authStore.js            # Zustand global state
│   │   ├── services/
│   │   │   └── api.js                  # Axios API client
│   │   └── i18n/
│   │       ├── config.js
│   │       └── locales/
│   │           ├── en.json
│   │           ├── hi.json
│   │           ├── ta.json
│   │           └── te.json
│   └── package.json
│
└── bharatlens-backend/
    ├── main.py                         # FastAPI app entry point
    ├── requirements.txt
    ├── .env.example
    └── app/
        ├── api/v1/
        │   ├── fraud.py                # Fraud detection endpoint
        │   ├── credit.py               # Credit scoring endpoint
        │   ├── chat.py                 # Chatbot endpoint
        │   └── dashboard.py            # Dashboard data endpoints
        ├── ml/
        │   ├── fraud_pipeline.py       # Fraud scoring + SHAP logic
        │   └── credit_pipeline.py      # Alternative credit scoring
        ├── schemas/
        │   ├── fraud.py                # Pydantic models
        │   ├── credit.py
        │   └── chat.py
        └── core/
            └── config.py               # Pydantic settings
```

---

## 🔐 Environment Variables

### Backend `.env`
```
SECRET_KEY=your_secret_key_min_32_chars
DATABASE_URL=postgresql+asyncpg://user:pass@host/bharatlens
GROQ_API_KEY=your_groq_api_key
FRONTEND_URL=http://localhost:5173
```

### Frontend `.env`
```
VITE_API_URL=http://localhost:8000
```

---

## 🗺️ Roadmap

- [x] Dual-role authentication (Banker / Rural User)
- [x] Real-time fraud scoring with SHAP explanations
- [x] Alternative credit scoring pipeline
- [x] Vernacular chatbot — EN, HI, TA, TE
- [x] Voice input in native Indian languages
- [x] Role-based protected routing
- [x] Dark mode + responsive design
- [ ] WebSocket live transaction streaming
- [ ] Trained Isolation Forest ML model on RBI dataset
- [ ] Aadhaar-linked behavior data integration
- [ ] RBI Sandbox certification
- [ ] Bank / NBFC API integration layer
- [ ] Mobile app (React Native)

---

## 🏆 Hackathon Context

Built for the **Economic Times Hackathon** under the theme of AI for Financial Inclusion and Security. BharatLens targets the intersection of two of India's biggest fintech challenges — fraud prevention and rural credit access — with a single unified AI platform.

**Target Impact:**
- 95%+ fraud detection accuracy
- <500ms response time
- 500M+ potential beneficiaries (unbanked Indians)
- ₹2.5L crore in annual fraud losses addressable

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first.

```bash
# Fork the repo, then:
git checkout -b feature/your-feature-name
git commit -m "feat: add your feature"
git push origin feature/your-feature-name
# Open a Pull Request
```

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 👨‍💻 Author

**Yaswanth** — Final Year B.E. Student, Thiagarajar College of Engineering

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=flat&logo=github)](https://github.com/Yaswanth-183)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat&logo=linkedin)](https://linkedin.com/in/yaswanth-balaji-s-18bab728b)

---

<div align="center">
Built with ❤️ for Bharat · Powered by GenAI · Deployed on Free Infrastructure
</div>
