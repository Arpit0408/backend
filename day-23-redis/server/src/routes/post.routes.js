import { Router } from "express";
import { createPostHandler, getPostDetails } from "../controller/post.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { createPostValidator, postIdValidator } from "../validators/post.validator.js";

const router = Router();

router.post("/", protect, createPostValidator, validate, createPostHandler);
router.get("/:postId", postIdValidator, validate, getPostDetails);

export default router;
