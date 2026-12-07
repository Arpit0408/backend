import { body, param } from "express-validator";

export const createPostValidator = [
  body("caption")
    .trim()
    .notEmpty()
    .withMessage("Caption is required")
    .isLength({ max: 2200 })
    .withMessage("Caption must be at most 2200 characters"),
  body("likes")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Likes must be a non-negative integer"),
];

export const postIdValidator = [
  param("postId").isMongoId().withMessage("Invalid post id"),
];
