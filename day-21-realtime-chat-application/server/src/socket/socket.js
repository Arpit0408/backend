import { Server } from "socket.io";
import { readAccessToken } from "../utils/auth.utils.js";

let io;

export function getIO() {
  if (!io) {
    throw new Error("Socket.io not initialized!");
  }
  return io;
}

export default function initSocket(httpServer) {
  io = new Server(httpServer, { cors: { origin: "*" } });

  io.use((socket, next) => {
    const token =
      socket.handshake.auth?.token ||
      socket.handshake.headers?.authorization?.split(" ")[1];

    if (!token) {
      return next(new Error("Authentication error"));
    }

    try {
      const decoded = readAccessToken(token, "access");
      console.log(decoded);
      if (!decoded) {
        return next(new Error("Authentication error"));
      }
      socket.user = decoded;
      next();
    } catch (err) {
      return next(new Error("Authentication error"));
    }
  });

  io.on("connection", (socket) => {
    console.log("connected:", socket.id);
    socket.on("message", (msg) => {
      socket.emit("message", { ...msg, email: socket.user.email });
    });
    socket.on("join_chat", (chatId) => {
      socket.join(chatId);
      console.log(`User ${socket.user.userId} joined chat: ${chatId}`);
    });

    socket.on("leave_chat", (chatId) => {
      socket.leave(chatId);
    });
    socket.on("disconnect", (reason) => {
      console.log("disconnected:", socket.id, reason);
    });
  });
}
