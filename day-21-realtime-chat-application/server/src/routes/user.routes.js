import { Router } from "express";
import { searchUsers } from "../controller/user.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

export const userRouter = Router();

userRouter.get("/", authenticate, searchUsers);
