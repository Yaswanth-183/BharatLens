from fastapi import APIRouter
from app.schemas.chat import ChatInput, ChatResult
from app.core.config import settings

router = APIRouter(prefix="/chat", tags=["Vernacular Chatbot"])

SYSTEM_PROMPTS = {
    "en": (
        "You are BharatLens financial assistant helping rural Indian users. "
        "Answer in simple English. Be friendly, helpful, and concise. Max 2 sentences."
    ),
    "hi": (
        "आप BharatLens के वित्तीय सहायक हैं जो ग्रामीण भारतीय उपयोगकर्ताओं की मदद करते हैं। "
        "सरल हिंदी में 2 वाक्यों में उत्तर दें।"
    ),
    "ta": (
        "நீங்கள் BharatLens நிதி உதவியாளர், கிராமப்புற இந்திய பயனர்களுக்கு உதவுகிறீர்கள். "
        "எளிய தமிழில் 2 வாக்கியங்களில் பதில் சொல்லுங்கள்."
    ),
    "te": (
        "మీరు BharatLens ఆర్థిక సహాయకుడు, గ్రామీణ భారతీయ వినియోగదారులకు సహాయం చేస్తున్నారు. "
        "సులభమైన తెలుగులో 2 వాక్యాలలో సమాధానం ఇవ్వండి."
    ),
}

FALLBACK_RESPONSES = {
    "en": "I'm here to help with your loans and payments. Please try again shortly.",
    "hi": "मैं आपकी मदद के लिए यहाँ हूँ। कृपया दोबारा कोशिश करें।",
    "ta": "நான் உதவ இங்கே இருக்கிறேன். மீண்டும் முயற்சிக்கவும்.",
    "te": "నేను సహాయం చేయడానికి ఇక్కడ ఉన్నాను. దయచేసి మళ్ళీ ప్రయత్నించండి.",
}


@router.post("/message", response_model=ChatResult)
async def chat(data: ChatInput):
    """
    Vernacular chatbot powered by Groq LLaMA 3.1.
    Supports English, Hindi, Tamil, Telugu.
    """
    try:
        from langchain_groq import ChatGroq
        from langchain_core.messages import HumanMessage, SystemMessage

        if not settings.GROQ_API_KEY:
            raise ValueError("GROQ_API_KEY not set")

        llm = ChatGroq(
            model=settings.GROQ_MODEL,
            api_key=settings.GROQ_API_KEY,
            temperature=0.4,
            max_tokens=150,
        )

        system = SYSTEM_PROMPTS.get(data.language, SYSTEM_PROMPTS["en"])

        # Inject user financial context if available
        context_parts = []
        if data.credit_score:
            context_parts.append(f"User credit score: {data.credit_score}.")
        if data.loan_amount:
            context_parts.append(f"Eligible loan amount: ₹{data.loan_amount:,.0f}.")
        if context_parts:
            system += " " + " ".join(context_parts)

        messages = [
            SystemMessage(content=system),
            HumanMessage(content=data.message),
        ]
        response = llm.invoke(messages)
        return {"response": response.content, "language": data.language}

    except Exception:
        return {
            "response": FALLBACK_RESPONSES.get(data.language, FALLBACK_RESPONSES["en"]),
            "language": data.language,
        }
