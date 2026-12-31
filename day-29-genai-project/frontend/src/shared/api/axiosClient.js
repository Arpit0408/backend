import axios from "axios";

let getAccessToken = () => null;
let onTokenRefreshed = () => {};
let onSessionExpired = () => {};

/**
 * Registers store accessors so axiosClient avoids circular imports with Redux store.
 *
 * @param {{
 *   getToken: () => string | null,
 *   onRefreshed: (payload: { user: object, accessToken: string }) => void,
 *   onExpired: () => void
 * }} handlers - Token lifecycle callbacks.
 */
export function configureAxiosAuth({ getToken, onRefreshed, onExpired }) {
  getAccessToken = getToken;
  onTokenRefreshed = onRefreshed;
  onSessionExpired = onExpired;
}

const axiosClient = axios.create({
  baseURL: "/api/v1",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshPromise = null;

const AUTH_SKIP_RETRY_PATHS = [
  "/auth/login",
  "/auth/register",
  "/auth/refresh",
  "/auth/logout",
];

axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const requestUrl = originalRequest?.url || "";

    const shouldSkipRefresh = AUTH_SKIP_RETRY_PATHS.some((path) =>
      requestUrl.includes(path)
    );

    if (
      status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      shouldSkipRefresh
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = axiosClient
          .post("/auth/refresh")
          .then((res) => res.data?.data)
          .finally(() => {
            refreshPromise = null;
          });
      }

      const refreshedData = await refreshPromise;
      if (!refreshedData?.accessToken) {
        onSessionExpired();
        return Promise.reject(error);
      }

      onTokenRefreshed(refreshedData);
      originalRequest.headers.Authorization = `Bearer ${refreshedData.accessToken}`;
      return axiosClient(originalRequest);
    } catch (refreshError) {
      onSessionExpired();
      return Promise.reject(refreshError);
    }
  }
);

export default axiosClient;
