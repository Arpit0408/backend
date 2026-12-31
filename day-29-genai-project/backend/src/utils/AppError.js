/**
 * Operational application error carrying HTTP status code and structured field errors.
 */
export class AppError extends Error {
  /**
   * Creates an operational AppError instance.
   *
   * @param {number} statusCode - HTTP status code to return.
   * @param {string} message - Human-readable error summary.
   * @param {Array<{ field: string, message: string }>} [errors=[]] - Field-level validation or conflict errors.
   */
  constructor(statusCode, message, errors = []) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.errors = Array.isArray(errors) ? errors : [];
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}
