from contextlib import asynccontextmanager

from core.vector_store import create_vector_index



@asynccontextmanager
async def lifespan(app):

    print(
        "⏳ Initializing Medical RAG Engine..."
    )


    create_vector_index()


    print(
        "🚀 Medical RAG Ready"
    )


    yield


    print(
        "🛑 Shutting down Medical RAG"

    )