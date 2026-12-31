import jwt from "jsonwebtoken";
import env from "../config/env.js";

const ACCESS_TOKEN_EXPIRY = "15m";
const REFRESH_TOKEN_EXPIRY = "7d";

/**
 * Signs a short-lived JWT access token containing user identity claims.
 *
 * @param {{ id: string, email: string }} payload - Token claims.
 * @returns {string} Signed access JWT.
 */
export function signAccessToken(payload) {
  return jwt.sign(
    { id: payload.id, email: payload.email },
    env.ACCESS_TOKEN_SECRET,
    { expiresIn: ACCESS_TOKEN_EXPIRY }
  );
}

/**
 * Signs a rotating JWT refresh token containing user identity claims.
 *
 * @param {{ id: string, email: string }} payload - Token claims.
 * @returns {string} Signed refresh JWT.
 */
export function signRefreshToken(payload) {
  return jwt.sign(
    { id: payload.id, email: payload.email },
    env.REFRESH_TOKEN_SECRET,
    { expiresIn: REFRESH_TOKEN_EXPIRY }
  );
}

/**
 * Generates an access and refresh token pair for an authenticated user.
 *
 * @param {{ id: string, email: string }} payload - Token claims.
 * @returns {{ accessToken: string, refreshToken: string }} Signed token pair.
 */
export function generateTokenPair(payload) {
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
  };
}

/**
 * Verifies a JWT access token and returns its decoded payload.
 *
 * @param {string} token - Raw bearer JWT string.
 * @returns {{ id: string, email: string, iat: number, exp: number }} Decoded token payload.
 * @throws {jwt.JsonWebTokenError | jwt.TokenExpiredError} When verification fails.
 */
export function verifyAccessToken(token) {
  return jwt.verify(token, env.ACCESS_TOKEN_SECRET);
}

/**
 * Verifies a JWT refresh token and returns its decoded payload.
 *
 * @param {string} token - Raw cookie JWT string.
 * @returns {{ id: string, email: string, iat: number, exp: number }} Decoded token payload.
 * @throws {jwt.JsonWebTokenError | jwt.TokenExpiredError} When verification fails.
 */
export function verifyRefreshToken(token) {
  return jwt.verify(token, env.REFRESH_TOKEN_SECRET);
}
