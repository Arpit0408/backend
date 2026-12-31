import dotenv from "dotenv";

dotenv.config();

const REQUIRED_ENV_VARS = [
  "MONGODB_URI",
  "ACCESS_TOKEN_SECRET",
  "REFRESH_TOKEN_SECRET",
];

/**
 * Validates required environment variables and returns a frozen configuration object.
 *
 * @returns {{
 *   PORT: number,
 *   NODE_ENV: string,
 *   MONGODB_URI: string,
 *   ACCESS_TOKEN_SECRET: string,
 *   REFRESH_TOKEN_SECRET: string,
 *   isProduction: boolean
 * }} Frozen environment configuration.
 * @throws {Error} When a required environment variable is missing or PORT is invalid.
 */
function loadEnv() {
  const missing = REQUIRED_ENV_VARS.filter((key) => {
    const value = process.env[key];
    return !value || value.trim() === "";
  });

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`
    );
  }

  const rawPort = process.env.PORT ?? "5000";
  const parsedPort = Number(rawPort);
  if (!Number.isInteger(parsedPort) || parsedPort <= 0) {
    throw new Error(`Invalid PORT value: "${rawPort}"`);
  }

  const nodeEnv = process.env.NODE_ENV?.trim() || "development";

  return Object.freeze({
    PORT: parsedPort,
    NODE_ENV: nodeEnv,
    MONGODB_URI: process.env.MONGODB_URI.trim(),
    ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET.trim(),
    REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET.trim(),
    isProduction: nodeEnv === "production",
  });
}

const env = loadEnv();

export default env;
