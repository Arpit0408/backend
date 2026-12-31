import mongoose from "mongoose";
import env from "./env.js";

/**
 * Establishes the Mongoose connection to MongoDB using configured environment settings.
 *
 * @returns {Promise<typeof mongoose>} Connected Mongoose instance.
 * @throws {Error} Propagates connection failures so startup aborts cleanly.
 */
export async function connectDB() {
  const connection = await mongoose.connect(env.MONGODB_URI);
  return connection;
}
