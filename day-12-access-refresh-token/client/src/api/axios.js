import axios from "axios";
import useAuth from "../context/AuthContext.jsx";

export default function useApi() {
  const api = axios.create({
    baseURL: "/api",
    withCredentials: true,
  });

  const AuthContext = useAuth();

  api.interceptors.request.use((config) => {
    if (AuthContext.accessToken) {
      config.headers.Authorization = `Bearer ${AuthContext.accessToken}`;
    }
    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (
        error.response &&
        error.response.status === 401 &&
        !error.config._retry
      ) {
        error.config._retry = true;
        const res = await axios.post(
          "/api/auth/refresh",
          {},
          { withCredentials: true },
        );
        AuthContext.setAccessToken(res.data.accessToken);
        error.config.headers.Authorization = `Bearer ${res.data.accessToken}`;
        return api(error.config);
      }
      return Promise.reject(error);
    },
  );

  return api;
}
