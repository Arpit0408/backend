import env from "../config/env.js";
import { AppError } from "../utils/AppError.js";

/**
 * Centralized error-handling middleware that formats all failure responses using the API contract.
 *
 * @param {Error & { statusCode?: number, errors?: Array<{ field: string, message: string }>, code?: number, keyValue?: Record<string, unknown>, path?: string }} err - Thrown or forwarded error.
 * @param {import("express").Request} _req - Express request object.
 * @param {import("express").Response} res - Express response object.
 * @param {import("express").NextFunction} _next - Express next callback.
 * @returns {import("express").Response} Standardized JSON error response.
 */
export function errorHandler(err, _req, res, _next) {
  let statusCode = 500;
  let message = "Internal server error";
  let errors = [];

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    errors = err.errors;
  } else if (err && err.code === 11000) {
    statusCode = 409;
    message = "Duplicate field value";
    const duplicateFields = Object.keys(err.keyValue || {});
    errors = duplicateFields.map((field) => ({
      field,
      message: `${field} is already registered`,
    }));
  } else if (err && err.name === "CastError") {
    statusCode = 400;
    message = "Invalid identifier";
    errors = [
      {
        field: err.path || "id",
        message: "Invalid identifier format",
      },
    ];
  } else if (
    err &&
    (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError")
  ) {
    statusCode = 401;
    message =
      err.name === "TokenExpiredError"
        ? "Token has expired"
        : "Invalid authentication token";
    errors = [];
  } else {
    console.error("Unhandled server error:", err);
  }

  const payload = {
    success: false,
    message,
    errors,
  };

  if (!env.isProduction && err?.stack) {
    payload.stack = err.stack;
  }

  return res.status(statusCode).json(payload);
}
