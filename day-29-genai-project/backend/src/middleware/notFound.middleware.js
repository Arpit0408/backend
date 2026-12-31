import { AppError } from "../utils/AppError.js";

/**
 * Handles unmatched routes by forwarding a 404 AppError to the centralized error handler.
 *
 * @param {import("express").Request} _req - Express request object.
 * @param {import("express").Response} _res - Express response object.
 * @param {import("express").NextFunction} next - Express next callback.
 * @returns {void}
 * @throws {AppError} Always throws a 404 Route not found error.
 */
export function notFound(_req, _res, next) {
  next(new AppError(404, "Route not found"));
}
