"""
RAG Service using Qdrant vector database for governance knowledge retrieval.
"""
from qdrant_client import QdrantClient
from qdrant_client.models import Distance, VectorParams, PointStruct
from app.core.config import settings
import uuid


class RAGService:
    def __init__(self):
        self.client = QdrantClient(url=settings.qdrant_url)
        self.collection = settings.qdrant_collection

    def ensure_collection(self, vector_size: int = 1024):
        collections = [c.name for c in self.client.get_collections().collections]
        if self.collection not in collections:
            self.client.create_collection(
                collection_name=self.collection,
                vectors_config=VectorParams(size=vector_size, distance=Distance.COSINE),
            )

    def index_document(self, text: str, embedding: list[float], metadata: dict):
        self.client.upsert(
            collection_name=self.collection,
            points=[PointStruct(id=str(uuid.uuid4()), vector=embedding, payload={"text": text, **metadata})],
        )

    def search(self, query_embedding: list[float], limit: int = 5) -> list[dict]:
        results = self.client.search(
            collection_name=self.collection,
            query_vector=query_embedding,
            limit=limit,
        )
        return [{"text": r.payload.get("text", ""), "score": r.score, **r.payload} for r in results]


rag_service = RAGService()
