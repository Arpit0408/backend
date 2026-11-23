import { body, validationResult } from "express-validator";

export const registerValidation = [
  body("email")
    .exists()
    .withMessage("email is required")
    .isEmail()
    .withMessage("Invalid email address"),

  body("password")
    .exists()
    .withMessage("Password is Required")
    .trim()
    .isLength({ min: 6 })
    .withMessage("Password at least 6 Characters long"),

  body("password")
    .exists()
    .withMessage("Password is Required")
    .trim()
    .isLength({ min: 6 })
    .withMessage("Password at least 6 Characters long"),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Invalid Request",
        errors: errors.array(),
      });
    }
    next();
  },
];
