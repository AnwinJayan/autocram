const WebSocket = require("ws");

const fastApiSockets = {}; // Store FastAPI WebSocket connections
const pendingMessages = {}; // Queue messages until FastAPI WebSocket is ready

function getFastApiUrl(path) {
  const fastApiRoutes = {
    "/ws/start": "ws://localhost:8000/ws/start",
    "/ws/process_pdf": "ws://localhost:8000/ws/process_pdf",
  };
  return fastApiRoutes[path] || null;
}

function connectToFastApi(route, wsClient) {
  if (
    !fastApiSockets[route] ||
    fastApiSockets[route].readyState !== WebSocket.OPEN
  ) {
    const fastApiUrl = getFastApiUrl(route);
    if (!fastApiUrl) {
      console.error(`❌ No FastAPI route mapped for ${route}`);
      wsClient.close();
      return;
    }

    console.log(`🔹 Connecting to FastAPI: ${fastApiUrl}`);
    const fastApiSocket = new WebSocket(fastApiUrl);
    fastApiSockets[route] = fastApiSocket;
    pendingMessages[route] = pendingMessages[route] || []; // Ensure a queue exists

    fastApiSocket.on("open", () => {
      console.log(`✅ Connected to FastAPI ${fastApiUrl}`);

      // Send any queued messages
      while (pendingMessages[route].length > 0) {
        const msg = pendingMessages[route].shift();
        console.log(`📤 Sending queued message: ${msg}`);
        fastApiSocket.send(msg);
      }
    });

    fastApiSocket.on("message", (message) => {
      console.log(`🔹 Received from FastAPI (${route})`);
      if (wsClient.readyState === WebSocket.OPEN) {
        wsClient.send(message.toString());
      }
    });

    fastApiSocket.on("error", (err) => {
      console.error(`❌ FastAPI WebSocket error (${route}):`, err.message);
    });

    fastApiSocket.on("close", (code, reason) => {
      console.warn(`⚠️ FastAPI WebSocket (${route}) disconnected:`, {
        code,
        reason,
      });
      if (wsClient.readyState === WebSocket.OPEN) {
        wsClient.close();
      }
      delete fastApiSockets[route];
    });
  }
}

function handleWebSocketConnection(route, wsClient) {
  console.log(`🔹 Client connected to ${route}`);
  connectToFastApi(route, wsClient);

  wsClient.on("message", (message) => {
    console.log(`🔹 Client sent: ${message}`);

    if (fastApiSockets[route]?.readyState === WebSocket.OPEN) {
      // If FastAPI WebSocket is ready, send message immediately
      fastApiSockets[route].send(message.toString());
    } else {
      // Otherwise, queue the message
      console.log(`⏳ Queuing message for ${route}: ${message}`);
      pendingMessages[route] = pendingMessages[route] || [];
      pendingMessages[route].push(message.toString());
    }
  });

  wsClient.on("error", (err) => {
    console.error(`❌ Client WebSocket error (${route}):`, err.message);
  });

  wsClient.on("close", (code, reason) => {
    console.log(`🔹 Client disconnected from ${route}:`, { code, reason });
    if (fastApiSockets[route]) {
      fastApiSockets[route].close();
      delete fastApiSockets[route];
    }
  });
}

module.exports = { handleWebSocketConnection };
