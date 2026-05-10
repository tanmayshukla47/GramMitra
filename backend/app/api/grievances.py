from fastapi import APIRouter
from app.models.schemas import Grievance, GrievanceCreate, GrievanceCategory, GrievancePriority, GrievanceStatus
from datetime import datetime
import uuid

router = APIRouter()

# In-memory store for demo
grievances_db: list[Grievance] = []


@router.post("/grievances", response_model=Grievance)
async def create_grievance(grievance: GrievanceCreate):
    new_grievance = Grievance(
        id=f"GRM-{datetime.now().strftime('%Y')}-{str(uuid.uuid4())[:4].upper()}",
        description=grievance.description,
        category=grievance.category,
        priority=_assess_priority(grievance.category, grievance.description),
        status=GrievanceStatus.REGISTERED,
        ward=grievance.ward,
        created_at=datetime.now(),
    )
    grievances_db.append(new_grievance)
    return new_grievance


@router.get("/grievances", response_model=list[Grievance])
async def list_grievances():
    return grievances_db


def _assess_priority(category: GrievanceCategory, description: str) -> GrievancePriority:
    critical_keywords = ["band", "emergency", "turant", "critical"]
    if any(k in description.lower() for k in critical_keywords):
        return GrievancePriority.CRITICAL
    if category in [GrievanceCategory.WATER, GrievanceCategory.HEALTHCARE]:
        return GrievancePriority.HIGH
    return GrievancePriority.MEDIUM
