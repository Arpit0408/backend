import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { authApi } from "../api/auth.api.js";
import {
  clearAuthError,
  clearCredentials,
  finishInitialization,
  selectAccessToken,
  selectAuthError,
  selectAuthFieldErrors,
  selectAuthStatus,
  selectAuthUser,
  selectIsAuthenticated,
  selectIsInitializing,
  selectLastRefreshedAt,
  setAuthError,
  setAuthLoading,
  setCredentials,
} from "../state/auth.slice.js";

/**
 * Extracts a normalized message and field error list from an Axios failure.
 *
 * @param {unknown} err
 * @param {string} fallbackMessage
 * @returns {{ message: string, fieldErrors: Array<{ field: string, message: string }> }}
 */
function parseApiError(err, fallbackMessage) {
  const responseData = err?.response?.data;
  if (responseData && typeof responseData === "object") {
    return {
      message: responseData.message || fallbackMessage,
      fieldErrors: Array.isArray(responseData.errors)
        ? responseData.errors
        : [],
    };
  }

  return {
    message: err?.message || fallbackMessage,
    fieldErrors: [],
  };
}

/**
 * Layer 1 (Hooks): Coordinates Redux auth state and auth API calls for UI components.
 */
export function useAuth() {
  const dispatch = useDispatch();

  const user = useSelector(selectAuthUser);
  const accessToken = useSelector(selectAccessToken);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isInitializing = useSelector(selectIsInitializing);
  const status = useSelector(selectAuthStatus);
  const error = useSelector(selectAuthError);
  const fieldErrors = useSelector(selectAuthFieldErrors);
  const lastRefreshedAt = useSelector(selectLastRefreshedAt);

  const initializeAuth = useCallback(async () => {
    try {
      const data = await authApi.refresh();
      dispatch(setCredentials(data));
    } catch {
      dispatch(clearCredentials());
    } finally {
      dispatch(finishInitialization());
    }
  }, [dispatch]);

  const register = useCallback(
    async ({ name, email, password }) => {
      dispatch(setAuthLoading());
      try {
        const data = await authApi.register({ name, email, password });
        dispatch(setCredentials(data));
        return { ok: true, data };
      } catch (err) {
        const parsed = parseApiError(err, "Unable to create account");
        dispatch(setAuthError(parsed));
        return { ok: false, ...parsed };
      }
    },
    [dispatch]
  );

  const login = useCallback(
    async ({ email, password }) => {
      dispatch(setAuthLoading());
      try {
        const data = await authApi.login({ email, password });
        dispatch(setCredentials(data));
        return { ok: true, data };
      } catch (err) {
        const parsed = parseApiError(err, "Unable to sign in");
        dispatch(setAuthError(parsed));
        return { ok: false, ...parsed };
      }
    },
    [dispatch]
  );

  const refreshSession = useCallback(async () => {
    dispatch(setAuthLoading());
    try {
      const data = await authApi.refresh();
      dispatch(setCredentials(data));
      return { ok: true, data };
    } catch (err) {
      const parsed = parseApiError(err, "Session refresh failed");
      dispatch(clearCredentials());
      dispatch(setAuthError(parsed));
      return { ok: false, ...parsed };
    }
  }, [dispatch]);

  const fetchCurrentUser = useCallback(async () => {
    try {
      const data = await authApi.me();
      dispatch(setCredentials({ user: data.user }));
      return { ok: true, data };
    } catch (err) {
      const parsed = parseApiError(err, "Unable to verify session");
      return { ok: false, ...parsed };
    }
  }, [dispatch]);

  const logout = useCallback(async () => {
    dispatch(setAuthLoading());
    try {
      await authApi.logout();
    } finally {
      dispatch(clearCredentials());
    }
  }, [dispatch]);

  const clearError = useCallback(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  return {
    user,
    accessToken,
    isAuthenticated,
    isInitializing,
    isLoading: status === "loading",
    status,
    error,
    fieldErrors,
    lastRefreshedAt,
    initializeAuth,
    register,
    login,
    refreshSession,
    fetchCurrentUser,
    logout,
    clearError,
  };
}
