require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const setupSocket = require("./socket/socket");

const app = express();
app.use(cors());
app.use(express.json());

// Optional health check
app.get("/health", (_, res) => res.json({ status: "OK" }));

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

setupSocket(io);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected (Chat Service)");

    server.listen(process.env.PORT, () => {
      console.log(`Chat service running on port ${process.env.PORT}`);
    });
  })
  .catch(console.error);
