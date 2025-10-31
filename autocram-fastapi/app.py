from fastapi import FastAPI, WebSocket, Request
import asyncio
from routes import upload_route as uploadRouter
from routes import ws_route as wsRouter
from routes import llm_route as llmRouter
from transformers import pipeline

app = FastAPI()

llama_model_id = "meta-llama/Llama-3.2-3B-Instruct"
llama_pipe = pipeline(
    "text-generation",
    model=llama_model_id,
    torch_dtype="auto",
    device_map="auto"
)
whisper_model_id="openai/whisper-small"
whisper_pipe = pipeline("automatic-speech-recognition", model=whisper_model_id)

print("✅ Models loaded into memory")

# Include the upload router
app.include_router(uploadRouter.router)

# Include the WebSocket router
app.include_router(wsRouter.router)

app.include_router(llmRouter.router)

@app.middleware("http")
async def log_requests(request: Request, call_next):
    print(f"🔹 Incoming Request: {request.method} {request.url}")
    response = await call_next(request)
    return response

'''
@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    print("✅ WebSocket Connected (Test Function)")

    # Send numbers 1-10 every 2 seconds
    for i in range(1, 11):
        await websocket.send_text(str(i))
        print(f"Sent: {i}")
        await asyncio.sleep(2)

    print("✅ Finished sending numbers")
'''

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)