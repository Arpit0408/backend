import { body } from "express-validator";

/**
 * Validation chain for user registration requests.
 * Enforces trimmed name (2-50 chars), normalized valid email, and password complexity.
 *
 * @type {import("express-validator").ValidationChain[]}
 */
export const registerValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Full name is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("Full name must be between 2 and 50 characters"),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email address is required")
    .isEmail()
    .withMessage("Enter a valid email address")
    .normalizeEmail(),
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters")
    .matches(/[A-Za-z]/)
    .withMessage("Password must include at least one letter")
    .matches(/\d/)
    .withMessage("Password must include at least one number"),
];

/**
 * Validation chain for user login requests.
 * Enforces valid normalized email and non-empty password.
 *
 * @type {import("express-validator").ValidationChain[]}
 */
export const loginValidator = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Enter a valid email address")
    .isEmail()
    .withMessage("Enter a valid email address")
    .normalizeEmail(),
  body("password")
    .notEmpty()
    .withMessage("Password is required"),
];
