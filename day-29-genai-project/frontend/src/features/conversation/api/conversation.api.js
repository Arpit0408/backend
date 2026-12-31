import axiosClient from "../../../shared/api/axiosClient.js";

/**
 * Layer 4 (API): Placeholder Axios API module for future conversation endpoints.
 * Authentication-only release: endpoints will be wired when chat features are added.
 */
export const conversationApi = {
  /**
   * Reserved for future conversation listing.
   *
   * @returns {Promise<Array<unknown>>}
   */
  async list() {
    const response = await axiosClient.get("/conversations");
    return response.data.data;
  },
};
