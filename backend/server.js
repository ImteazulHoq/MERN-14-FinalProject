const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config({ path: path.join(__dirname, "..", ".env.development.local") });
}
const app = require("./src/app");
const http = require("http");
const { Server } = require("socket.io");
const { createAdapter } = require("@socket.io/redis-adapter");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const cacheClient = require("./src/services/cache.services");
const connectDB = require("./src/config/db/db");
const MessageModel = require("./src/models/message.model");
const UserModel = require("./src/models/user.model");

let initialization;
const subscriber = cacheClient.duplicate();
cacheClient.on("error", (error) => console.error("Redis error:", error.message));
subscriber.on("error", (error) => console.error("Redis subscriber error:", error.message));

function initialize() {
  if (!initialization) {
    initialization = (async () => {
      if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is required");
      await Promise.all([connectDB(), cacheClient.ping(), subscriber.ping()]);
      io.adapter(createAdapter(cacheClient, subscriber));
    })().catch((error) => {
      initialization = undefined;
      throw error;
    });
  }
  return initialization;
}

const server = http.createServer((req, res) => {
  initialize().then(() => app(req, res)).catch((error) => {
    console.error("Backend initialization failed:", error.message);
    res.writeHead(503, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Service unavailable" }));
  });
});
const io = new Server(server, { cors: { origin: process.env.FRONTEND_URL || "http://localhost:5173", credentials: true } });

io.use(async (socket, next) => {
  try {
    await initialize();
    const cookie = (socket.handshake.headers.cookie || "").split(";").map(value => value.trim()).find(value => value.startsWith("token="));
    const token = cookie && decodeURIComponent(cookie.slice(6));
    if (!token || await cacheClient.get(token)) return next(new Error("Unauthorized"));
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (!await UserModel.exists({ _id: payload.id })) return next(new Error("Unauthorized"));
    socket.userId = String(payload.id);
    socket.token = token;
    return next();
  } catch { return next(new Error("Unauthorized")); }
});

io.on("connection", (socket) => {
  socket.emit("take_SID", socket.id);
  socket.on("join-room", async ({ roomId } = {}) => {
    try {
      const ids = typeof roomId === "string" ? roomId.split("_") : [];
      if (ids.length !== 2 || !ids.includes(socket.userId) || ids.some(id => !mongoose.isValidObjectId(id)) || ids.slice().sort().join("_") !== roomId || await cacheClient.get(socket.token)) return;
      await socket.join(roomId);
      const messages = await MessageModel.find({ room_id: roomId }).sort({ createdAt: 1 });
      socket.emit("load-old-messages", messages);
    } catch (error) { console.error("Join room error:", error.message); }
  });
  socket.on("send-msg", async (msg = {}) => {
    try {
      const ids = typeof msg.roomId === "string" ? msg.roomId.split("_") : [];
      if (!socket.rooms.has(msg.roomId) || ids.length !== 2 || !ids.includes(socket.userId) || !ids.includes(String(msg.receiver_id)) || String(msg.receiver_id) === socket.userId || typeof msg.text !== "string" || !msg.text.trim() || msg.text.length > 5000 || await cacheClient.get(socket.token)) return;
      jwt.verify(socket.token, process.env.JWT_SECRET);
      const message = await MessageModel.create({ sender_id: socket.userId, receiver_id: msg.receiver_id, room_id: msg.roomId, content: msg.text.trim() });
      io.to(msg.roomId).emit("receive-msg", message);
    } catch (error) { console.error("Send message error:", error.message); }
  });
});

async function start() {
  await initialize();
  server.listen(process.env.PORT || 3000, () => console.log(`Server listening on port ${process.env.PORT || 3000}`));
}

if (require.main === module) {
  start().catch((error) => { console.error("Startup failed:", error.message); process.exit(1); });
}

module.exports = server;
