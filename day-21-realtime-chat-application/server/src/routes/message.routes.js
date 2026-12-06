import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { getMessages, sendMessage } from "../controller/message.controller.js";

export const messageRouter = Router();

messageRouter.post("/", authenticate, sendMessage);
messageRouter.get("/:chatId", authenticate, getMessages);
