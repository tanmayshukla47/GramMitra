from pydantic import BaseModel
from enum import Enum
from datetime import datetime
from typing import Optional


class GrievanceCategory(str, Enum):
    WATER = "water"
    ROAD = "road"
    ELECTRICITY = "electricity"
    SANITATION = "sanitation"
    HEALTHCARE = "healthcare"
    EDUCATION = "education"
    OTHER = "other"


class GrievancePriority(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class GrievanceStatus(str, Enum):
    REGISTERED = "registered"
    ASSIGNED = "assigned"
    IN_PROGRESS = "in_progress"
    ESCALATED = "escalated"
    RESOLVED = "resolved"


class ChatMessage(BaseModel):
    message: str
    language: str = "hi"
    session_id: Optional[str] = None


class ChatResponse(BaseModel):
    response: str
    agent: str
    actions_taken: list[str] = []
    session_id: str


class GrievanceCreate(BaseModel):
    description: str
    category: GrievanceCategory
    ward: Optional[str] = None
    citizen_name: Optional[str] = None
    citizen_phone: Optional[str] = None


class Grievance(BaseModel):
    id: str
    description: str
    category: GrievanceCategory
    priority: GrievancePriority
    status: GrievanceStatus
    ward: Optional[str] = None
    created_at: datetime
    assigned_to: Optional[str] = None


class SchemeInfo(BaseModel):
    id: str
    name: str
    name_hi: str
    description: str
    eligibility: list[str]
    benefits: str
    category: str
