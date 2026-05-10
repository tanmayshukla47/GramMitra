from fastapi import APIRouter
from app.models.schemas import SchemeInfo

router = APIRouter()

SCHEMES_DB: list[SchemeInfo] = [
    SchemeInfo(
        id="pmgsy", name="Pradhan Mantri Gram Sadak Yojana", name_hi="प्रधानमंत्री ग्राम सड़क योजना",
        description="All-weather road connectivity to unconnected habitations",
        eligibility=["Unconnected habitation with 500+ population (plain)", "250+ population (hilly/tribal)"],
        benefits="Pucca road construction to village", category="infrastructure",
    ),
    SchemeInfo(
        id="jjm", name="Jal Jeevan Mission", name_hi="जल जीवन मिशन",
        description="Functional household tap connection to every rural household",
        eligibility=["All rural households", "Priority to SC/ST habitations", "Water quality affected areas"],
        benefits="55 lpcd potable water through tap connection", category="water",
    ),
    SchemeInfo(
        id="pmay-g", name="Pradhan Mantri Awaas Yojana - Gramin", name_hi="प्रधानमंत्री आवास योजना - ग्रामीण",
        description="Pucca house with basic amenities to houseless and those in kutcha houses",
        eligibility=["Houseless families", "Families in kutcha/dilapidated houses", "SECC 2011 data based"],
        benefits="Rs 1.20 lakh (plain) / Rs 1.30 lakh (hilly) for house construction", category="housing",
    ),
    SchemeInfo(
        id="mgnrega", name="MGNREGA", name_hi="मनरेगा",
        description="100 days guaranteed wage employment to rural households",
        eligibility=["Any rural household adult", "Willing to do unskilled manual work"],
        benefits="100 days employment at minimum wage", category="employment",
    ),
    SchemeInfo(
        id="pm-kisan", name="PM-KISAN", name_hi="पीएम-किसान सम्मान निधि",
        description="Income support to all landholding farmer families",
        eligibility=["All landholding farmer families", "Subject to exclusion criteria"],
        benefits="Rs 6000 per year in 3 installments", category="agriculture",
    ),
]


@router.get("/schemes", response_model=list[SchemeInfo])
async def list_schemes(category: str | None = None):
    if category:
        return [s for s in SCHEMES_DB if s.category == category]
    return SCHEMES_DB


@router.get("/schemes/{scheme_id}", response_model=SchemeInfo)
async def get_scheme(scheme_id: str):
    for s in SCHEMES_DB:
        if s.id == scheme_id:
            return s
    return {"error": "Scheme not found"}
