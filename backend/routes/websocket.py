from fastapi import (
    APIRouter,
    WebSocket,
    WebSocketDisconnect
)


from services.rag_service import (
    execute_rag_inference_stream
)



router = APIRouter()



@router.websocket("/ws/chat")
async def websocket_chat(
        websocket:WebSocket
):

    await websocket.accept()


    print(
        "🚀 Websocket connected"
    )


    try:

        while True:


            message = await websocket.receive_text()


            async for token in execute_rag_inference_stream(
                message
            ):


                await websocket.send_json(

                    {
                        "type":"token",
                        "content":token
                    }

                )



            await websocket.send_json(

                {
                    "type":"status",
                    "content":"[DONE]"
                }

            )


    except WebSocketDisconnect:


        print(
            "Client disconnected"
        )



    except Exception as e:


        print(
            "Socket error:",
            e
        )

        await websocket.close(
            code=1011
        )