import config from "../config/config.js";
import jwt from "jsonwebtoken";

export function createAccessToken({ userId, email }) {
  const accessToken = jwt.sign(
    {
      userId,
      email,
    },
    config.ACCESS_TOKEN_SECRET,
    { expiresIn: "15m" },
  );
  return accessToken;
}

export function readAccessToken(accessToken) {
  try {
    return jwt.verify(accessToken, config.ACCESS_TOKEN_SECRET);
  } catch (error) {
    return null;
  }
}

export function createRefreshToken({ userId, email }) {
  const refreshToken = jwt.sign(
    {
      userId,
      email,
    },
    config.REFRESH_TOKEN_SECRET,
    { expiresIn: "7d" },
  );

  return refreshToken;
}

export function readRefreshToken(refreshToken) {
  try {
    return jwt.verify(refreshToken, config.REFRESH_TOKEN_SECRET);
  } catch (error) {
    return null;
  }
}
