import PostModel from "../models/post.model.js";
import { senFiles } from "../services/storage.service.js";

export const createPost = async (req, res) => {
  const { caption } = req.body;
  const files = req.files;

  if (!caption || !files)
    return res.status(400).json({
      success: false,
      message: "field are required",
    });

  const uploadPromises = files.map((file) => {
    return senFiles(file.buffer, file.originalname);
  });

  const uploadResults = await Promise.all(uploadPromises);

  const imageUrls = uploadResults.map((result) => result.url);

  const post = await PostModel.create({
    caption,
    image: imageUrls,
  });

  return res.status(201).json({
    success: true,
    message: "post created successfully",
    post,
  });
};

export const getAllPost = async (req, res) => {
  const posts = await PostModel.find();

  return res.status(200).json({
    success: true,
    message: "posts fetched successfully",
    posts,
  });
};
