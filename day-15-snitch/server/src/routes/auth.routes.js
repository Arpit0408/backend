import { Router } from "express";
import {
  registorValidator,
  loginValidator,
} from "../validators/auth.validator.js";
import {
  login,
  register,
  getMe,
  refresh,
} from "../controller/auth.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", registorValidator, register);
router.post("/login", loginValidator, login);
router.get("/me", authenticate, getMe);
router.post("/refresh", refresh);

export default router;
