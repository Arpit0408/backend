import axiosClient from "../../../shared/api/axiosClient.js";

/**
 * Layer 4 (API): Axios calls for the auth feature.
 */
export const authApi = {
  /**
   * Registers a new user account.
   *
   * @param {{ name: string, email: string, password: string }} payload
   * @returns {Promise<{ user: object, accessToken: string }>}
   */
  async register(payload) {
    const response = await axiosClient.post("/auth/register", payload);
    return response.data.data;
  },

  /**
   * Authenticates an existing user.
   *
   * @param {{ email: string, password: string }} payload
   * @returns {Promise<{ user: object, accessToken: string }>}
   */
  async login(payload) {
    const response = await axiosClient.post("/auth/login", payload);
    return response.data.data;
  },

  /**
   * Rotates the httpOnly refresh token cookie and issues a fresh access token.
   *
   * @returns {Promise<{ user: object, accessToken: string }>}
   */
  async refresh() {
    const response = await axiosClient.post("/auth/refresh");
    return response.data.data;
  },

  /**
   * Clears the persisted refresh token and httpOnly cookie on the server.
   *
   * @returns {Promise<null>}
   */
  async logout() {
    const response = await axiosClient.post("/auth/logout");
    return response.data.data;
  },

  /**
   * Fetches the authenticated user's profile using the active access token.
   *
   * @returns {Promise<{ user: object }>}
   */
  async me() {
    const response = await axiosClient.get("/auth/me");
    return response.data.data;
  },
};
