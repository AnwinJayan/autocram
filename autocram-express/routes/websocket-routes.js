const WebSocket = require("ws");
const websocketController = require("../controllers/websocket-controller");

const wsServer = new WebSocket.Server({ noServer: true });

function handleUpgrade(request, socket, head) {
  const { url } = request;
  wsServer.handleUpgrade(request, socket, head, (ws) => {
    wsServer.emit("connection", ws, request);
    websocketController.handleWebSocketConnection(url, ws);
  });
}

module.exports = { handleUpgrade };
