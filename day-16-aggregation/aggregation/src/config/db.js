import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export async function connectDB() {
  const mongoUri =
    process.env.MONGO_URI;

  await mongoose.connect(mongoUri);

  return mongoose.connection;
}
