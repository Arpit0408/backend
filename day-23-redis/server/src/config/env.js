import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: process.env.PORT || 3000,
  MONGO_URI: process.env.MONGO_URI || "mongodb://localhost:27017/redis-learn",
  JWT_SECRET: process.env.JWT_SECRET || "supersecretjwtkeychangeinproduction",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
};
