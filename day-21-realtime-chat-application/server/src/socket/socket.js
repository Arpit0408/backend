import { Server } from "socket.io";
import { readAccessToken } from "../utils/auth.utils.js";

export default function (httpServer) {
  const io = new Server(httpServer);

  io.use((socket, next) => {
    const token = socket.handshake.headers?.authorization?.split(" ")[1];

    if (!token) {
      return next(new Error("Authentication error"));
    }

    try {
      const decoded = readAccessToken(token);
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
    socket.on("message", (msg) => {
      socket.broadcast.emit("message", { ...msg, email: socket.user.email });
    });
  });
}
