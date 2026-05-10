"""
Sarvam AI Voice Service for Hindi Speech-to-Text and Text-to-Speech.
Uses Sarvam AI APIs (saarika:v2.5 for STT, bulbul:v3 for TTS).
"""
import httpx
import base64
from app.core.config import settings

SARVAM_BASE_URL = "https://api.sarvam.ai"


class SarvamVoiceService:
    def __init__(self):
        self.api_key = settings.sarvam_api_key
        self.headers = {"api-subscription-key": self.api_key}

    async def speech_to_text(self, audio_bytes: bytes, filename: str = "audio.wav") -> str:
        """Convert Hindi speech to text using Sarvam AI saarika:v2.5"""
        async with httpx.AsyncClient(timeout=30) as client:
            response = await client.post(
                f"{SARVAM_BASE_URL}/speech-to-text",
                headers=self.headers,
                files={"file": (filename, audio_bytes, "audio/wav")},
                data={"model": "saarika:v2.5", "language_code": "hi-IN"},
            )
            if response.status_code == 200:
                return response.json().get("transcript", "")
            return f"STT Error: {response.status_code}"

    async def text_to_speech(self, text: str) -> str:
        """Convert Hindi text to speech using Sarvam AI bulbul:v3. Returns base64 audio."""
        async with httpx.AsyncClient(timeout=30) as client:
            response = await client.post(
                f"{SARVAM_BASE_URL}/text-to-speech",
                headers={**self.headers, "Content-Type": "application/json"},
                json={
                    "text": text,
                    "target_language_code": "hi-IN",
                    "model": "bulbul:v3",
                    "speaker": "ritu",
                    "pace": 1.0,
                },
            )
            if response.status_code == 200:
                data = response.json()
                audios = data.get("audios", [])
                return audios[0] if audios else ""
            return ""


voice_service = SarvamVoiceService()
