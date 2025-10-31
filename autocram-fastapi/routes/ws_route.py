from fastapi import APIRouter, WebSocket, WebSocketDisconnect
import asyncio
from marker_utils import process_stored_pdf
from hf_utils import process_section

router = APIRouter()
ws_clients = set()  # Store active WebSocket connections

@router.websocket("/ws/process_pdf")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    ws_clients.add(websocket)
    print("Client connected")
    try:
        filename = await websocket.receive_text()
        print("filename", filename)
        filePath = f"./uploads/{filename}"
        print(f"Received filename: {filename}")
        sections = process_stored_pdf(filePath)
        if not sections:  # Handle empty or invalid processing result
            await websocket.send_text("Error: No sections found in the PDF")
            return

        for idx, section in enumerate(sections):
            if websocket.client_state.name != "CONNECTED":
                print("WebSocket connection closed, stopping processing.")
                break

            try:
                await asyncio.wait_for(websocket.receive_json(), timeout=0.01)
            except asyncio.TimeoutError:
                pass
            except WebSocketDisconnect:
                print("Client disconnected during processing")
                break

            processed_section = process_section(section)
            # processed_section = process_section_ollama(section) 
            processed_section["progress"] = round((idx + 1) / len(sections) * 100, 2)
            processed_section["siNo"] = idx + 1
            await websocket.send_json(processed_section)

            await asyncio.sleep(0.01)
            
    except WebSocketDisconnect:
        print("Client disconnected")
    except Exception as e:
        print(f"An error occurred: {e}")
        try:
            if websocket.client_state.name == "CONNECTED":
                await websocket.send_json({"Error": str(e)})
        except:
            pass  # Ignore if WebSocket is already closed
    finally:
        ws_clients.discard(websocket)
        if websocket.client_state.name == "CONNECTED":  # Check before closing
            await websocket.close()
        print("WebSocket closed")