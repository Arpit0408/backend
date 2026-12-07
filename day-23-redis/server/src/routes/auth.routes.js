import { Router } from "express";
import {
  getMe,
  login,
  logout,
  refresh,
  register,
} from "../controller/auth.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import {
  loginValidator,
  refreshTokenValidator,
  registerValidator,
} from "../validators/auth.validator.js";

const router = Router();

router.post("/register", registerValidator, validate, register);
router.post("/login", loginValidator, validate, login);
router.post("/refresh", refreshTokenValidator, validate, refresh);
router.post("/logout", protect, logout);
router.get("/me", protect, getMe);

export default router;
