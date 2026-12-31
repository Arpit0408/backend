import { findUserById } from "../DAO/user.dao.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { verifyAccessToken } from "../utils/jwt.js";

/**
 * Formats a Mongoose user document into a safe public representation.
 *
 * @param {import("mongoose").Document} userDoc - User document retrieved from the DAO.
 * @returns {{ id: string, name: string, email: string, createdAt: Date, updatedAt: Date }} Public user object.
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
 * Verifies the Bearer access token and attaches the authenticated user to req.user.
 *
 * @param {import("express").Request} req - Express request object.
 * @param {import("express").Response} _res - Express response object.
 * @param {import("express").NextFunction} next - Express next callback.
 * @returns {Promise<void>}
 * @throws {AppError} When the token is missing, invalid, or references a nonexistent user.
 */
export const requireAuth = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AppError(401, "Authentication required");
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    throw new AppError(401, "Authentication required");
  }

  const decoded = verifyAccessToken(token);
  const user = await findUserById(decoded.id);
  if (!user) {
    throw new AppError(401, "Authentication required");
  }

  req.user = toPublicUser(user);
  next();
});
