import env from "../config/env.js";
import {
  clearRefreshToken,
  createUser,
  findUserByEmail,
  findUserByIdWithRefreshToken,
  updateRefreshToken,
} from "../DAO/user.dao.js";
import { AppError } from "../utils/AppError.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { generateTokenPair, verifyRefreshToken } from "../utils/jwt.js";

const REFRESH_COOKIE_NAME = "refreshToken";
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

const REFRESH_COOKIE_OPTIONS = Object.freeze({
  httpOnly: true,
  secure: env.isProduction,
  sameSite: "strict",
  maxAge: SEVEN_DAYS_MS,
  path: "/api/v1/auth",
});

const CLEAR_COOKIE_OPTIONS = Object.freeze({
  httpOnly: true,
  secure: env.isProduction,
  sameSite: "strict",
  path: "/api/v1/auth",
});

/**
 * Maps a Mongoose user document to the public user shape without sensitive fields.
 *
 * @param {import("mongoose").Document} userDoc - Persisted user document.
 * @returns {{ id: string, name: string, email: string, createdAt: Date, updatedAt: Date }} Public user payload.
 */
function toPublicUser(userDoc) {
  return {
    id: String(userDoc._id),
    name: userDoc.name,
    email: userDoc.email,
    createdAt: userDoc.createdAt,
    updatedAt: userDoc.updatedAt,
  };
}

/**
 * Registers a new user account, persists a rotating refresh token, and issues auth tokens.
 *
 * @param {import("express").Request} req - Express request with validated name, email, and password.
 * @param {import("express").Response} res - Express response object.
 * @returns {Promise<import("express").Response>} 201 JSON response with public user and access token.
 * @throws {AppError} 409 when an account with the email already exists.
 */
export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw new AppError(409, "Account already exists", [
      { field: "email", message: "Email is already registered" },
    ]);
  }

  const user = await createUser({ name, email, password });
  const { accessToken, refreshToken } = generateTokenPair({
    id: String(user._id),
    email: user.email,
  });

  await updateRefreshToken(String(user._id), refreshToken);
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, REFRESH_COOKIE_OPTIONS);

  return sendSuccess(res, 201, "Registration successful", {
    user: toPublicUser(user),
    accessToken,
  });
});

/**
 * Authenticates an existing user with email and password and issues rotated tokens.
 *
 * @param {import("express").Request} req - Express request with validated email and password.
 * @param {import("express").Response} res - Express response object.
 * @returns {Promise<import("express").Response>} 200 JSON response with public user and access token.
 * @throws {AppError} 401 with generic "Invalid credentials" on nonexistent user or wrong password.
 */
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await findUserByEmail(email);
  if (!user) {
    throw new AppError(401, "Invalid credentials");
  }

  const isPasswordMatch = await user.comparePassword(password);
  if (!isPasswordMatch) {
    throw new AppError(401, "Invalid credentials");
  }

  const { accessToken, refreshToken } = generateTokenPair({
    id: String(user._id),
    email: user.email,
  });

  await updateRefreshToken(String(user._id), refreshToken);
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, REFRESH_COOKIE_OPTIONS);

  return sendSuccess(res, 200, "Login successful", {
    user: toPublicUser(user),
    accessToken,
  });
});

/**
 * Verifies the httpOnly refresh cookie against the stored token, rotates both tokens, and resets the cookie.
 *
 * @param {import("express").Request} req - Express request containing the refreshToken cookie.
 * @param {import("express").Response} res - Express response object.
 * @returns {Promise<import("express").Response>} 200 JSON response with public user and rotated access token.
 * @throws {AppError} 401 when the cookie is missing, invalid, or mismatched.
 */
export const refresh = asyncHandler(async (req, res) => {
  const incomingRefreshToken = req.cookies?.[REFRESH_COOKIE_NAME];
  if (!incomingRefreshToken) {
    throw new AppError(401, "Refresh token is missing");
  }

  const decoded = verifyRefreshToken(incomingRefreshToken);
  const user = await findUserByIdWithRefreshToken(decoded.id);

  if (!user || !user.refreshToken || user.refreshToken !== incomingRefreshToken) {
    res.clearCookie(REFRESH_COOKIE_NAME, CLEAR_COOKIE_OPTIONS);
    throw new AppError(401, "Invalid refresh token");
  }

  const { accessToken, refreshToken } = generateTokenPair({
    id: String(user._id),
    email: user.email,
  });

  await updateRefreshToken(String(user._id), refreshToken);
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, REFRESH_COOKIE_OPTIONS);

  return sendSuccess(res, 200, "Session refreshed", {
    user: toPublicUser(user),
    accessToken,
  });
});

/**
 * Invalidates the stored refresh token and clears the refresh cookie.
 *
 * @param {import("express").Request} req - Express request object.
 * @param {import("express").Response} res - Express response object.
 * @returns {Promise<import("express").Response>} 200 JSON response confirming logout.
 */
export const logout = asyncHandler(async (req, res) => {
  const incomingRefreshToken = req.cookies?.[REFRESH_COOKIE_NAME];

  if (incomingRefreshToken) {
    try {
      const decoded = verifyRefreshToken(incomingRefreshToken);
      if (decoded?.id) {
        await clearRefreshToken(decoded.id);
      }
    } catch {
      // Clear the cookie regardless of whether the incoming token was expired or invalid.
    }
  }

  res.clearCookie(REFRESH_COOKIE_NAME, CLEAR_COOKIE_OPTIONS);

  return sendSuccess(res, 200, "Logout successful", null);
});

/**
 * Returns the authenticated user's public profile attached by auth middleware.
 *
 * @param {import("express").Request} req - Authenticated Express request with req.user.
 * @param {import("express").Response} res - Express response object.
 * @returns {Promise<import("express").Response>} 200 JSON response containing the public user.
 */
export const me = asyncHandler(async (req, res) => {
  return sendSuccess(res, 200, "Authenticated user retrieved", {
    user: req.user,
  });
});
