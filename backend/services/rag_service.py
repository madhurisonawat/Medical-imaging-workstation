from ollama import AsyncClient


from core.vector_store import get_index

from core.config import (
    OLLAMA_MODEL,
    TOP_K,
    SIMILARITY_THRESHOLD
)

from utils.prompts import (
    greeting_prompt,
    medical_context_prompt,
    general_medical_prompt
)



async def execute_rag_inference_stream(
        user_prompt:str
):


    index = get_index()



    if index is None:

        yield "[Vector database unavailable]"
        return



    greetings=[
        "hi",
        "hello",
        "hey",
        "greetings",
        "good morning"
    ]



    client = AsyncClient(
        timeout=300
    )



    if user_prompt.lower().strip() in greetings:


        response = await client.chat(

            model=OLLAMA_MODEL,

            messages=[
                {
                    "role":"system",
                    "content":greeting_prompt()
                },
                {
                    "role":"user",
                    "content":user_prompt
                }
            ],

            stream=True
        )



        async for chunk in response:

            token=chunk["message"]["content"]

            if token:
                yield token


        return




    retriever=index.as_retriever(
        similarity_top_k=TOP_K
    )


    nodes=retriever.retrieve(
        user_prompt
    )



    valid=False


    if nodes:

        score = nodes[0].score or 1

        if score > SIMILARITY_THRESHOLD:

            valid=True



    if valid:


        context="\n---\n".join(

            [
                n.node.get_content()
                for n in nodes
            ]

        )


        system_prompt = medical_context_prompt(
            context
        )



    else:

        system_prompt = general_medical_prompt()



    response = await client.chat(

        model=OLLAMA_MODEL,

        messages=[
            {
                "role":"system",
                "content":system_prompt
            },
            {
                "role":"user",
                "content":user_prompt
            }
        ],

        stream=True

    )



    async for chunk in response:

        token = chunk["message"]["content"]

        if token:
            yield token