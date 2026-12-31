import UserModel from "../models/user.model.js";

/**
 * Creates and persists a new user document.
 *
 * @param {{ name: string, email: string, password: string }} userData - Validated registration payload.
 * @returns {Promise<import("mongoose").Document>} Newly created user document.
 */
export async function createUser({ name, email, password }) {
  return UserModel.create({ name, email, password });
}

/**
 * Finds a user by email address, including the hashed password for credential verification.
 *
 * @param {string} email - Normalized email address.
 * @returns {Promise<import("mongoose").Document | null>} Matching user document or null.
 */
export async function findUserByEmail(email) {
  return UserModel.findOne({ email }).select("+password");
}

/**
 * Finds a user by primary identifier without sensitive credential fields.
 *
 * @param {string} userId - MongoDB user ObjectId string.
 * @returns {Promise<import("mongoose").Document | null>} Matching user document or null.
 */
export async function findUserById(userId) {
  return UserModel.findById(userId);
}

/**
 * Finds a user by primary identifier and selects the stored refresh token.
 *
 * @param {string} userId - MongoDB user ObjectId string.
 * @returns {Promise<import("mongoose").Document | null>} Matching user document with refreshToken or null.
 */
export async function findUserByIdWithRefreshToken(userId) {
  return UserModel.findById(userId).select("+refreshToken");
}

/**
 * Persists a newly issued refresh token on the user document.
 *
 * @param {string} userId - MongoDB user ObjectId string.
 * @param {string} refreshToken - Newly generated refresh JWT.
 * @returns {Promise<import("mongoose").Document | null>} Updated user document or null.
 */
export async function updateRefreshToken(userId, refreshToken) {
  return UserModel.findByIdAndUpdate(
    userId,
    { refreshToken },
    { new: true }
  );
}

/**
 * Clears the persisted refresh token for the given user.
 *
 * @param {string} userId - MongoDB user ObjectId string.
 * @returns {Promise<import("mongoose").Document | null>} Updated user document or null.
 */
export async function clearRefreshToken(userId) {
  return UserModel.findByIdAndUpdate(
    userId,
    { refreshToken: null },
    { new: true }
  );
}
