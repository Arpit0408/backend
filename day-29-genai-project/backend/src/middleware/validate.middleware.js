import { validationResult } from "express-validator";
import { AppError } from "../utils/AppError.js";

/**
 * Collects express-validator results and throws a structured 422 AppError when invalid.
 *
 * @param {import("express").Request} req - Express request object.
 * @param {import("express").Response} _res - Express response object.
 * @param {import("express").NextFunction} next - Express next callback.
 * @returns {void}
 * @throws {AppError} When one or more validation rules fail.
 */
export function validate(req, _res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) {
    return next();
  }

  const fieldErrors = result.array().map((err) => ({
    field: err.path || "request",
    message: String(err.msg),
  }));

  throw new AppError(422, "Validation failed", fieldErrors);
}
