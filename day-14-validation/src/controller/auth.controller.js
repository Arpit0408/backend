import userModel from "../models/user.model.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;

export async function register(req, res) {
  const { email, phone, password } = req.body;
  const errors = [];

  //   if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
  //     errors.push({ field: "email", message: "Enter a valid email address" });
  //   }

  //   if (typeof phone !== "string" || !PHONE_REGEX.test(phone.trim())) {
  //     errors.push({
  //       field: "phone",
  //       message: "Enter a valid 10-digit Indian mobile number",
  //     });
  //   }

  //   if (typeof password !== "string" || password.trim() === "") {
  //     errors.push({
  //       field: "password",
  //       message: "Password cannot be empty or only spaces",
  //     });
  //   } else if (password.length < 8) {
  //     errors.push({
  //       field: "password",
  //       message: "Password must be at least 8 characters",
  //     });
  //   }

  //   if (errors.length > 0) {
  //     console.table(errors);
  //     return res.status(400).json({ success: false, errors });
  //   }

  const user = await userModel.create({
    email,
    phone,
    passwordHash: password,
  });

  res.status(201).json({
    message: "user created succesfully",
    date: {
      email,
      phone,
      id: user._id,
    },
  });
}
