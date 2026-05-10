from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import chat, grievances, schemes, health

app = FastAPI(title="GramMitra API", version="1.0.0", description="Agentic AI-Powered Rural Governance Copilot")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router, tags=["Health"])
app.include_router(chat.router, prefix="/api/v1", tags=["Chat"])
app.include_router(grievances.router, prefix="/api/v1", tags=["Grievances"])
app.include_router(schemes.router, prefix="/api/v1", tags=["Schemes"])
