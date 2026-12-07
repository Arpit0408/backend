import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { createUser, findUserByEmail } from "../DAO/user.dao.js";

const signToken = (userId) =>
  jwt.sign({ id: userId }, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
});

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ message: "Email already in use" });
    }

    const user = await createUser({ name, email, password });
    const token = signToken(user._id);

    return res.status(201).json({
      user: formatUser(user),
      token,
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await findUserByEmail(email, true);
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = signToken(user._id);

    return res.status(200).json({
      user: formatUser(user),
      token,
    });
  } catch (error) {
    next(error);
  }
};

export const getMe = (req, res) => {
  return res.status(200).json({ user: formatUser(req.user) });
};
