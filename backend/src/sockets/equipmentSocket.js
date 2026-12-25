function initializeEquipmentSocket(io) {
    io.on("connection", (socket) => {
        console.log("Client connected:", socket.id);

        socket.on("error", (error) => {
            console.error(`Socket error (${socket.id}):`, error.message);
        });

        socket.on("disconnect", (reason) => {
            console.log(`Client disconnected (${socket.id}):`, reason);
        });
    });

    io.engine.on("connection_error", (error) => {
        console.error("Socket.IO connection error:", error.message);
    });
}

module.exports = initializeEquipmentSocket;
