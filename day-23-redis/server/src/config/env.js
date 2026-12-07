import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: process.env.PORT || 3000,
  MONGO_URI: process.env.MONGO_URI || "mongodb://localhost:27017/redis-learn",
  JWT_ACCESS_SECRET:
    process.env.JWT_ACCESS_SECRET || "supersecretaccesskeychangeinproduction",
  JWT_REFRESH_SECRET:
    process.env.JWT_REFRESH_SECRET || "supersecretrefreshkeychangeinproduction",
  JWT_ACCESS_EXPIRES_IN: process.env.JWT_ACCESS_EXPIRES_IN || "15m",
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
};
