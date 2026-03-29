from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.v1 import fraud, credit, chat, dashboard

app = FastAPI(
    title="BharatLens API",
    description="AI-powered fraud detection and rural credit scoring for India",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        settings.FRONTEND_URL,
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(fraud.router, prefix="/api/v1")
app.include_router(credit.router, prefix="/api/v1")
app.include_router(chat.router, prefix="/api/v1")
app.include_router(dashboard.router, prefix="/api/v1")


@app.get("/health", tags=["Health"])
async def health():
    return {"status": "ok", "service": "BharatLens API", "version": "1.0.0"}


@app.get("/", tags=["Root"])
async def root():
    return {
        "message": "BharatLens API is running.",
        "docs": "/docs",
        "health": "/health",
    }
