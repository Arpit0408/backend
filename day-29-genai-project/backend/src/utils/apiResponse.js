/**
 * Sends a standardized JSON success envelope.
 *
 * @param {import("express").Response} res - Express response object.
 * @param {number} statusCode - HTTP status code.
 * @param {string} message - Success status message.
 * @param {unknown} [data={}] - Response payload; defaults to an empty object.
 * @returns {import("express").Response} Express JSON response.
 */
export function sendSuccess(res, statusCode, message, data = {}) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
}
