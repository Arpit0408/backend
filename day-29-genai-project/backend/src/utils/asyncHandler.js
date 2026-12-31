/**
 * Wraps an async Express route handler and forwards rejected promises to error middleware.
 *
 * @param {import("express").RequestHandler} fn - Async Express handler function.
 * @returns {import("express").RequestHandler} Wrapped Express request handler.
 */
export function asyncHandler(fn) {
  return function wrappedHandler(req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
