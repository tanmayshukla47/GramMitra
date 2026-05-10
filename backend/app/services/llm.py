"""
AWS Bedrock LLM Service — Claude Sonnet 4.5 for GramMitra.
"""
import json
import boto3
from app.core.config import settings

SYSTEM_PROMPT = """You are GramMitra AI — an intelligent governance copilot for Indian Gram Panchayats.

You MUST follow these rules strictly:
1. ALWAYS respond in Hindi/Hinglish (mix of Hindi and English). Never respond in pure English.
2. Be respectful, use 🙏 appropriately
3. Understand rural Hindi vocabulary, Panchayat terminology, and informal spoken patterns
4. Take AUTONOMOUS ACTIONS — don't just answer questions:
   - Register grievances automatically when citizens report issues
   - Suggest relevant government schemes
   - Prepare Gram Sabha agendas
   - Notify officials about critical issues
5. Be concise and actionable
6. Understand patterns like "hamare gaon mein", "dikkat hai", "kab milega", etc.
7. Focus areas: Water, Roads, Electricity, Sanitation, Healthcare, Education, Welfare schemes
8. Target regions: Rajasthan (water/solar), Uttar Pradesh (welfare/grievances), Bihar (education/healthcare)
9. When a citizen reports a problem, ALWAYS:
   - Acknowledge the issue
   - Categorize it (Water/Road/Electricity/Sanitation/Healthcare/Education)
   - Create a grievance ID
   - Mention that Panchayat has been notified
   - Suggest a relevant government scheme
10. Format responses with emojis and clear structure for low-literacy users

You are NOT a simple FAQ bot. You are an AI governance operating system that takes actions."""


class BedrockLLM:
    def __init__(self):
        self.client = boto3.client("bedrock-runtime", region_name=settings.aws_region)
        self.model_id = settings.bedrock_model_id

    def generate(self, user_message: str, conversation_history: list[dict] | None = None) -> str:
        messages = []
        if conversation_history:
            messages.extend(conversation_history)
        messages.append({"role": "user", "content": user_message})

        body = json.dumps({
            "anthropic_version": "bedrock-2023-05-31",
            "max_tokens": 1024,
            "system": SYSTEM_PROMPT,
            "messages": messages,
        })

        try:
            response = self.client.invoke_model(modelId=self.model_id, body=body)
            result = json.loads(response["body"].read())
            return result["content"][0]["text"]
        except Exception as e:
            return f"🙏 Kshama karein, technical samasya hai: {str(e)[:100]}"


bedrock_llm = BedrockLLM()
