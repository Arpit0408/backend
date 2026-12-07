import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import {
  createUser,
  findUserByEmail,
  findUserById,
  updateRefreshToken,
} from "../DAO/user.dao.js";

const generateTokens = (userId) => {
  const accessToken = jwt.sign({ id: userId }, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN,
  });
  const refreshToken = jwt.sign({ id: userId }, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN,
  });
  return { accessToken, refreshToken };
};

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
    const tokens = generateTokens(user._id);
    await updateRefreshToken(user._id, tokens.refreshToken);

    return res.status(201).json({
      user: formatUser(user),
      ...tokens,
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

    const tokens = generateTokens(user._id);
    await updateRefreshToken(user._id, tokens.refreshToken);

    return res.status(200).json({
      user: formatUser(user),
      ...tokens,
    });
  } catch (error) {
    next(error);
  }
};

export const refresh = async (req, res) => {
  const { refreshToken } = req.body;

  try {
    const decoded = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET);
    const user = await findUserById(decoded.id, true);

    if (!user || user.refreshToken !== refreshToken) {
      return res.status(401).json({ message: "Invalid refresh token" });
    }

    const tokens = generateTokens(user._id);
    await updateRefreshToken(user._id, tokens.refreshToken);

    return res.status(200).json(tokens);
  } catch {
    return res.status(401).json({ message: "Invalid or expired refresh token" });
  }
};

export const logout = async (req, res, next) => {
  try {
    await updateRefreshToken(req.user._id, null);
    return res.status(200).json({ message: "Logged out" });
  } catch (error) {
    next(error);
  }
};

export const getMe = (req, res) => {
  return res.status(200).json({ user: formatUser(req.user) });
};
