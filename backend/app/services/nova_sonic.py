"""
Amazon Nova Sonic Speech-to-Speech service for GramMitra.
Provides real-time voice conversation via WebSocket using bidirectional streaming.
Model: amazon.nova-sonic-v1:0
"""
import json
import uuid
import base64
import asyncio
import boto3
from app.core.config import settings

SYSTEM_PROMPT = (
    "You are Suhani, a friendly and warm AI voice assistant for Indian Gram Panchayats. "
    "You speak in Hindi and Hinglish naturally. You help villagers with: "
    "government schemes, grievance registration, Panchayat governance, rural development. "
    "Keep responses short (2-3 sentences), conversational, and helpful. "
    "Be empathetic and use simple language that rural citizens understand. "
    "You represent GramMitra - an AI governance copilot for villages."
)


def get_session_events(prompt_name: str, content_name: str, audio_content_name: str) -> list[str]:
    """Generate the sequence of session initialization events for Nova Sonic."""
    events = []

    # Session start
    events.append(json.dumps({
        "event": {
            "sessionStart": {
                "inferenceConfiguration": {
                    "maxTokens": 1024,
                    "topP": 0.9,
                    "temperature": 0.7
                }
            }
        }
    }))

    # Prompt start
    events.append(json.dumps({
        "event": {
            "promptStart": {
                "promptName": prompt_name,
                "textOutputConfiguration": {"mediaType": "text/plain"},
                "audioOutputConfiguration": {
                    "mediaType": "audio/lpcm",
                    "sampleRateHertz": 24000,
                    "sampleSizeBits": 16,
                    "channelCount": 1,
                    "voiceId": "ruth",
                    "encoding": "base64",
                    "audioType": "SPEECH"
                }
            }
        }
    }))

    # System prompt content start
    events.append(json.dumps({
        "event": {
            "contentStart": {
                "promptName": prompt_name,
                "contentName": content_name,
                "type": "TEXT",
                "interactive": True,
                "role": "SYSTEM",
                "textInputConfiguration": {"mediaType": "text/plain"}
            }
        }
    }))

    # System prompt text
    events.append(json.dumps({
        "event": {
            "textInput": {
                "promptName": prompt_name,
                "contentName": content_name,
                "content": SYSTEM_PROMPT
            }
        }
    }))

    # System prompt content end
    events.append(json.dumps({
        "event": {
            "contentEnd": {
                "promptName": prompt_name,
                "contentName": content_name
            }
        }
    }))

    # Audio input content start
    events.append(json.dumps({
        "event": {
            "contentStart": {
                "promptName": prompt_name,
                "contentName": audio_content_name,
                "type": "AUDIO",
                "interactive": True,
                "role": "USER",
                "audioInputConfiguration": {
                    "mediaType": "audio/lpcm",
                    "sampleRateHertz": 16000,
                    "sampleSizeBits": 16,
                    "channelCount": 1,
                    "audioType": "SPEECH",
                    "encoding": "base64"
                }
            }
        }
    }))

    return events


def create_audio_event(prompt_name: str, audio_content_name: str, audio_base64: str) -> str:
    return json.dumps({
        "event": {
            "audioInput": {
                "promptName": prompt_name,
                "contentName": audio_content_name,
                "content": audio_base64
            }
        }
    })


def create_end_events(prompt_name: str, audio_content_name: str) -> list[str]:
    events = []
    events.append(json.dumps({
        "event": {"contentEnd": {"promptName": prompt_name, "contentName": audio_content_name}}
    }))
    events.append(json.dumps({
        "event": {"promptEnd": {"promptName": prompt_name}}
    }))
    events.append(json.dumps({
        "event": {"sessionEnd": {}}
    }))
    return events
