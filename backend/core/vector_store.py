import os

from datasets import load_dataset

from llama_index.core import (
    VectorStoreIndex,
    StorageContext,
    load_index_from_storage,
    Document
)

from llama_index.embeddings.ollama import OllamaEmbedding


from core.config import (
    EMBEDDING_MODEL,
    OLLAMA_BASE_URL,
    PERSIST_DIR,
    HF_DATASET
)



medical_index = None



def get_embedding_model():

    return OllamaEmbedding(
        model_name=EMBEDDING_MODEL,
        base_url=OLLAMA_BASE_URL
    )




def create_vector_index():

    global medical_index


    embedding_model = get_embedding_model()


    if os.path.exists(PERSIST_DIR):

        print(
            "💾 Loading existing vector storage..."
        )

        storage_context = StorageContext.from_defaults(
            persist_dir=PERSIST_DIR
        )


        medical_index = load_index_from_storage(
            storage_context,
            embed_model=embedding_model
        )


        return medical_index



    print(
        "⚡ Creating new medical vector database..."
    )


    dataset = load_dataset(
        HF_DATASET
    )


    split = dataset.get(
        "train",
        dataset[list(dataset.keys())[0]]
    )


    documents=[]


    for row in split.select(
        range(min(200,len(split)))
    ):

        text = (
            row.get("dialogue")
            or row.get("conversation")
            or str(row)
        )


        documents.append(
            Document(
                text=text,
                extra_info={
                    "source":"HuggingFace Medical Dataset"
                }
            )
        )



    print(
        f"Embedding {len(documents)} documents..."
    )


    medical_index = VectorStoreIndex.from_documents(
        documents,
        embed_model=embedding_model
    )



    medical_index.storage_context.persist(
        persist_dir=PERSIST_DIR
    )


    print(
        "✅ Vector index created"
    )


    return medical_index




def get_index():

    return medical_index