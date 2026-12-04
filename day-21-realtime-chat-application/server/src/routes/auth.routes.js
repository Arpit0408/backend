import { Router } from "express";
import {
  register,
  login,
  getMe,
  refreshToken,
  logout,
} from "../controller/auth.controller.js";
import {
  registerValidation,
  loginValidation,
} from "../validators/auth.validator.js";
import { authenticate } from "../middlewares/auth.middleware.js";

export const authRouter = Router();

// register Api
authRouter.post("/register", registerValidation, register);
authRouter.post("/login", loginValidation, login);
authRouter.get("/me", authenticate, getMe);
authRouter.post("/refresh", refreshToken);
authRouter.post("/logout", authenticate, logout);
