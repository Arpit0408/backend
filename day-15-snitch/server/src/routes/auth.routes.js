import { Router } from "express";
import { registorValidator } from "../validators/auth.validator.js";
import { register } from "../controller/auth.controller.js";
const router = Router();

router.post("/register", registorValidator, register);

export default router;
