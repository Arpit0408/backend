import { Post } from "../models/post.model.js";

export const createPost = async (postData) => {
  return Post.create(postData);
};

export const findPostById = async (postId) => {
  return Post.findById(postId).populate("user", "name email");
};
