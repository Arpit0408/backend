import { createPost, findPostById } from "../DAO/post.dao.js";
import { Redis } from "ioredis";

const redis = new Redis()

export const createPostHandler = async (req, res, next) => {
  try {
    const { caption, likes } = req.body;
    const post = await createPost({
      user: req.user._id,
      caption,
      ...(likes !== undefined ? { likes } : {}),
    });

    return res.status(201).json({ post });
  } catch (error) {
    next(error);
  }
};

export const getPostDetails = async (req, res, next) => {
  try {
    const cacheKey = `post:${req.params.postId}`;
    const cachedPost = await redis.get(cacheKey);

    if (cachedPost) {
      return res.status(200).json({ post: JSON.parse(cachedPost) });
    }

    const post = await findPostById(req.params.postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    await redis.set(cacheKey, JSON.stringify(post), "EX", 60);
    return res.status(200).json({ post });
  } catch (error) {
    next(error);
  }
};
