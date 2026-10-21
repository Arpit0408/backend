import express from "express";
import { createPost, getAllPost } from "../controller/post.controller.js";
import upload from "../config/multer.config.js";

const router = express.Router();

router.post("/create", upload.array("images", 5), createPost);
router.get("/getAllPost", getAllPost);

export default router;
