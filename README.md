# GramMitra — Agentic AI-Powered Rural Governance Copilot

> "AI should adapt to villages, not villages adapt to AI."

GramMitra is a modern, AI-native governance platform designed for progressive Gram Panchayats in India. It transforms village governance, welfare delivery, and citizen engagement through collaborative AI agents.

## Architecture

- **Frontend**: Next.js + React + TailwindCSS + Framer Motion
- **Backend**: FastAPI (Python) + Node.js microservices
- **AI Stack**: AWS Bedrock + LangChain + LangGraph + CrewAI + LlamaIndex
- **Vector DB**: Qdrant
- **Database**: PostgreSQL + Redis
- **Infrastructure**: AWS (Bedrock, Lambda, ECS, API Gateway, S3, Cognito)

## Getting Started

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Target Regions
- Rajasthan (Water, Infrastructure, Livelihoods, Solar)
- Uttar Pradesh (Welfare, Grievances, Employment)
- Bihar (Education, Healthcare, Migration, Infrastructure)

## Core AI Agents
1. **Citizen Assistance Agent** — Scheme guidance, eligibility, voice-enabled helpdesk
2. **Panchayat Governance Agent** — Admin workflows, Gram Sabha prep, resolution drafting
3. **Grievance Resolution Agent** — Complaint registration, routing, tracking
4. **Welfare Intelligence Agent** — Scheme recommendations, gap analysis
5. **Rural Development Planning Agent** — Infrastructure suggestions, prioritization
