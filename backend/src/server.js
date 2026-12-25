require("dotenv").config();

const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const {
    testDatabaseConnection
} = require("./config/database");

const equipmentRoutes = require("./routes/equipmentRoutes");

const initializeEquipmentSocket = require(
    "./sockets/equipmentSocket"
);

const authRoutes = require("./routes/authRoutes");

const app = express();
const server = http.createServer(app);

const frontendOrigin = process.env.FRONTEND_URL || "http://localhost:5173";
const allowedOrigins = frontendOrigin.includes("localhost:5173")
    ? [frontendOrigin, "http://127.0.0.1:5173"]
    : [frontendOrigin];

// Middleware
app.use(cors({
    origin: allowedOrigins
}));

app.use(express.json());

// Create Socket.IO server
const io = new Server(server, {
    cors: {
        origin: allowedOrigins,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
    }
});

// Make Socket.IO available to controllers
app.set("io", io);

// Initialize WebSocket connections
initializeEquipmentSocket(io);

// API routes
app.use("/api/equipment", equipmentRoutes);

// Health check
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "EyeROV Equipment Tracker API is running"
    });
});

app.use("/api/auth", authRoutes);
// Start server
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await testDatabaseConnection();

        server.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
            console.log("Socket.IO server is ready");
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();
