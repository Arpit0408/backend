import bcrypt from "bcryptjs";
import userModel from "../models/user.model.js";
import { createAccessToken, createRefreshToken } from "../utils/auth.utils.js";

export async function register(req, res) {
  const { email, name, password, role } = req.body;
  const isEmailexisted = await userModel.findOne({ email });

  if (isEmailexisted) {
    return res.status(400).json({
      message: "User already exists with this email address",
      errors: [
        {
          path: "email",
          msg: "User already exists with this email address",
        },
      ],
    });
  }

  const user = await userModel.create({
    email,
    name,
    passwordHash: await bcrypt.hash(password, 12),
    role,
  });

  const accessToken = createAccessToken({ userId: user._id, role: user.role });
  const refreshToken = createRefreshToken({
    userId: user._id,
    role: user.role,
  });

  await userModel.findByIdAndUpdate(user._id, { refreshToken });

  res.status(201).json({
    message: "User Registered Successfully",
    data: {
      user: {
        email: user.email,
        name: user.name,
        role: user.role,
        id: user._id,
      },
      accessToken,
    },
  });
}
