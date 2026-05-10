"""
GramMitra Agent Orchestrator — Routes to Claude Sonnet 4.5 via AWS Bedrock.
"""
from app.services.llm import bedrock_llm

# In-memory conversation store
conversations: dict[str, list[dict]] = {}


async def process_message(message: str, session_id: str, language: str = "hi") -> dict:
    # Get or create conversation history
    history = conversations.get(session_id, [])

    # Call Claude Sonnet 4.5 via Bedrock
    response = bedrock_llm.generate(message, history if history else None)

    # Update conversation history (keep last 20 messages)
    history.append({"role": "user", "content": message})
    history.append({"role": "assistant", "content": response})
    conversations[session_id] = history[-20:]

    # Detect which agent handled it based on content
    agent = _detect_agent(message)

    return {
        "response": response,
        "agent": agent,
        "actions": [],
    }


def _detect_agent(message: str) -> str:
    lower = message.lower()
    grievance_kw = ["shikayat", "complaint", "toot", "kharab", "band", "problem", "dikkat", "samasya"]
    scheme_kw = ["yojana", "scheme", "labh", "benefit", "paisa"]
    governance_kw = ["gram sabha", "meeting", "resolution", "panchayat", "agenda"]
    welfare_kw = ["garib", "ration", "bpl", "pension"]

    if any(k in lower for k in grievance_kw):
        return "Grievance Resolution Agent"
    if any(k in lower for k in scheme_kw):
        return "Citizen Assistance Agent"
    if any(k in lower for k in governance_kw):
        return "Panchayat Governance Agent"
    if any(k in lower for k in welfare_kw):
        return "Welfare Intelligence Agent"
    return "Citizen Assistance Agent"
