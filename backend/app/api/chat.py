from fastapi import APIRouter, UploadFile, File, WebSocket, WebSocketDisconnect
from fastapi.responses import JSONResponse
from app.models.schemas import ChatMessage, ChatResponse
from app.agents.orchestrator import process_message
import uuid

router = APIRouter()


@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(message: ChatMessage):
    session_id = message.session_id or str(uuid.uuid4())
    result = await process_message(message.message, session_id, message.language)
    return ChatResponse(
        response=result["response"],
        agent=result["agent"],
        actions_taken=result.get("actions", []),
        session_id=session_id,
    )


@router.post("/voice/stt")
async def speech_to_text(file: UploadFile = File(...)):
    """Placeholder STT — browser Web Speech API is used on frontend instead."""
    return {"transcript": "", "note": "Use browser Web Speech API for free STT"}
