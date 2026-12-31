import app from "./app.js";
import { connectDB } from "./config/db.js";
import env from "./config/env.js";

/**
 * Connects to MongoDB first and then starts the Express HTTP server.
 *
 * @returns {Promise<void>}
 */
async function startServer() {
  try {
    await connectDB();
    app.listen(env.PORT, () => {
      console.log(
        `downbot backend listening on port ${env.PORT} (${env.NODE_ENV})`
      );
    });
  } catch (error) {
    console.error("Failed to start downbot backend:", error);
    process.exit(1);
  }
}

startServer();
