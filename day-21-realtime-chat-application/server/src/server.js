import http from "http";
import app from "./app/app.js";
import config from "./config/config.js";
import connectDB from "./config/db.js";
import initSocket from "./socket/socket.js";
const PORT = config.PORT;

await connectDB();
const httpServer = http.createServer(app);
initSocket(httpServer);

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
