import { Router } from "express";
import {
  login,
  logout,
  me,
  refresh,
  register,
} from "../controller/auth.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import {
  loginValidator,
  registerValidator,
} from "../validators/auth.validator.js";

const authRouter = Router();

/**
 * @route POST /api/v1/auth/register
 * @desc Validate input, create a new user, and issue access + rotating refresh tokens.
 */
authRouter.post("/register", registerValidator, validate, register);

/**
 * @route POST /api/v1/auth/login
 * @desc Validate credentials, authenticate user, and issue access + rotating refresh tokens.
 */
authRouter.post("/login", loginValidator, validate, login);

/**
 * @route POST /api/v1/auth/refresh
 * @desc Verify refresh cookie against stored token and rotate both tokens.
 */
authRouter.post("/refresh", refresh);

/**
 * @route POST /api/v1/auth/logout
 * @desc Clear persisted refresh token and expire the httpOnly refresh cookie.
 */
authRouter.post("/logout", logout);

/**
 * @route GET /api/v1/auth/me
 * @desc Return the authenticated user's public profile.
 */
authRouter.get("/me", requireAuth, me);

export default authRouter;
