import mongoose from "mongoose";
import { ChatModel } from "../models/chat.models.js";
import { UserModel } from "../models/user.models.js";
import { MessageModel } from "../models/message.models.js";

export async function accessChats(req, res) {
  try {
    const { userId } = req.body;

    if (!userId || !mongoose.isValidObjectId(userId)) {
      return res.status(400).json({
        message: "Valid userId is required",
      });
    }

    if (userId === req.user.userId) {
      return res.status(400).json({
        message: "You cannot create a chat with yourself",
      });
    }

    const targetUserExists = await UserModel.exists({ _id: userId });
    if (!targetUserExists) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const existingChat = await ChatModel.findOne({
      participants: { $all: [req.user.userId, userId], $size: 2 },
    })
      .populate("participants", "name email dp")
      .populate({
        path: "lastMessage",
        populate: { path: "sender", select: "name email dp" },
      });

    if (existingChat) {
      return res.status(200).json({
        message: "Chat fetched successfully",
        data: { chat: existingChat },
      });
    }

    const newChat = await ChatModel.create({
      participants: [req.user.userId, userId],
    });

    const fullChat = await newChat.populate("participants", "name email dp");

    return res.status(201).json({
      message: "Chat created successfully",
      data: { chat: fullChat },
    });
  } catch (error) {
    console.error("Access chat error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

export async function getMyChats(req, res) {
  try {
    const chats = await ChatModel.find({
      participants: req.user.userId,
    })
      .populate("participants", "name email dp")
      .populate({
        path: "lastMessage",
        populate: { path: "sender", select: "name email dp" },
      })
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      message: "Chats fetched successfully",
      data: { chats },
    });
  } catch (error) {
    console.error("Get my chats error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}
