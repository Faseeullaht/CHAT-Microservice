const { validateToken } = require("../grpc/auth.client");
const { saveMessage } = require("../controllers/chat.controller");

function setupSocket(io) {
  // Middleware → Auth
  io.use(async (socket, next) => {
    const token = socket.handshake.auth?.token || socket.handshake.query?.token;

    if (!token) {
      return next(new Error("Invalid token"));
    }

    const userId = await validateToken(token);
    if (!userId) {
      return next(new Error("Invalid token"));
    }

    socket.userId = userId;
    next();
  });

  io.on("connection", (socket) => {
    console.log("Connected:", socket.userId);

    socket.on("message", async (text) => {
      try {
        console.log("Incoming message:", text);

        const msg = await saveMessage(socket.userId, text);

        io.emit("message", msg);
      } catch (error) {
        console.error("Message handler error:", error);

        socket.emit("error", {
          message: "Failed to send message",
        });
      }
    });

    socket.on("disconnect", () => {
      console.log("Disconnected:", socket.userId);
    });
  });
}

module.exports = setupSocket;
