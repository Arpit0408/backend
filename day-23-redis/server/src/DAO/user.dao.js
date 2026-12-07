import { User } from "../models/user.model.js";

export const createUser = async (userData) => {
  return User.create(userData);
};

export const findUserByEmail = async (email, includePassword = false) => {
  const query = User.findOne({ email });
  return includePassword ? query.select("+password") : query;
};

export const findUserById = async (id, includeRefreshToken = false) => {
  const query = User.findById(id);
  return includeRefreshToken ? query.select("+refreshToken") : query;
};

export const updateRefreshToken = async (id, refreshToken) => {
  return User.findByIdAndUpdate(id, { refreshToken });
};
