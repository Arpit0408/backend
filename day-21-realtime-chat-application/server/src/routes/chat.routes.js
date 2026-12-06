import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { accessChats, getMyChats } from "../controller/chat.controller.js";

export const chatRouter = Router();

// Access Chat Api
// accessChat (POST /api/v1/chats):
chatRouter.post("/", authenticate, accessChats);
chatRouter.get("/", authenticate, getMyChats);
