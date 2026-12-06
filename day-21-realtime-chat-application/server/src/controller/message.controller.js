import mongoose from "mongoose";
import { ChatModel } from "../models/chat.models.js";
import { MessageModel } from "../models/message.models.js";
import { getIO } from "../socket/socket.js";

export async function sendMessage(req, res) {
  try {
    const { chatId, content } = req.body;

    if (!chatId || !mongoose.isValidObjectId(chatId)) {
      return res.status(400).json({ message: "Valid chatId is required" });
    }

    if (!content || typeof content !== "string" || !content.trim()) {
      return res.status(400).json({ message: "Message content is required" });
    }

    const chat = await ChatModel.findOne({
      _id: chatId,
      participants: req.user.userId,
    });

    if (!chat) {
      return res
        .status(404)
        .json({ message: "Chat not found or access denied" });
    }

    const newMessage = await MessageModel.create({
      chat: chatId,
      sender: req.user.userId,
      content: content.trim(),
    });

    await ChatModel.findByIdAndUpdate(chatId, {
      lastMessage: newMessage._id,
    });

    const fullMessage = await newMessage.populate("sender", "name email dp");

    // Emit live message to everyone in this chat room
    try {
      getIO().to(chatId).emit("receive_message", fullMessage);
    } catch (socketError) {
      console.warn("Socket emit skipped:", socketError.message);
    }

    return res.status(201).json({
      message: "Message sent successfully",
      data: { message: fullMessage },
    });
  } catch (error) {
    console.error("Send message error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function getMessages(req, res) {
  try {
    const { chatId } = req.params;

    if (!chatId || !mongoose.isValidObjectId(chatId)) {
      return res.status(400).json({ message: "Valid chatId is required" });
    }

    const chatExists = await ChatModel.exists({
      _id: chatId,
      participants: req.user.userId,
    });

    if (!chatExists) {
      return res
        .status(404)
        .json({ message: "Chat not found or access denied" });
    }

    const messages = await MessageModel.find({ chat: chatId })
      .populate("sender", "name email dp")
      .sort({ createdAt: 1 });

    return res.status(200).json({
      message: "Messages fetched successfully",
      data: { messages },
    });
  } catch (error) {
    console.error("Get messages error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
