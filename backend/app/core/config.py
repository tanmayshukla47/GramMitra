from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "GramMitra API"
    debug: bool = False
    aws_region: str = "us-east-1"
    bedrock_model_id: str = "us.anthropic.claude-sonnet-4-5-20250929-v1:0"
    nova_sonic_model_id: str = "amazon.nova-sonic-v1:0"
    qdrant_url: str = "http://localhost:6333"
    qdrant_collection: str = "grammitra_knowledge"
    redis_url: str = "redis://localhost:6379"
    database_url: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/grammitra"

    class Config:
        env_file = ".env"


settings = Settings()
