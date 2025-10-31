const express = require("express");
const http = require("http");
const cors = require("cors");
const connectDB = require("./db/connect.js");

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const websocketRoutes = require("./routes/websocket-routes");
const uploadRouter = require("./routes/upload-route.js");
const courseRouter = require("./routes/course-routes.js"); // Import the new route
const ssRouter = require("./routes/ss-routes.js"); // Add the new route
const evalRouter = require("./routes/evaluation-route.js");

// Handle WebSocket upgrades
server.on("upgrade", (request, socket, head) => {
  websocketRoutes.handleUpgrade(request, socket, head);
});

app.use("/upload", uploadRouter);
app.use("/courses", courseRouter); // Use the new route
app.use("/ss", ssRouter); // Add the new route
app.use("/eval", evalRouter);

async function startServer() {
  try {
    // Connect to MongoDB database
    await connectDB();
    console.log("Connected to MongoDB");
    // Start the server on port 5000
    server.listen(5000, () => console.log("Server running on localhost:5000"));
  } catch (error) {
    console.error("Database connection error:", error);
  }
}

startServer();
