from fastapi import FastAPI

from fastapi.middleware.cors import CORSMiddleware


from core.lifespan import lifespan

from routes.websocket import router as websocket_router




app = FastAPI(

    title="Medical RAG AI Assistant",

    lifespan=lifespan

)



app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]

)



app.include_router(
    websocket_router
)



@app.get("/")
def health():

    return {
        "status":"Medical RAG API running"
    }



if __name__=="__main__":

    import uvicorn


    uvicorn.run(

        "main:app",

        host="0.0.0.0",

        port=8000,

        reload=True
    )