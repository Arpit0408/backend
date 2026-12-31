import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  accessToken: null,
  status: "idle",
  isInitializing: true,
  error: null,
  fieldErrors: [],
  lastRefreshedAt: null,
};

/**
 * Layer 3 (State): Redux Toolkit slice for authentication state.
 */
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthLoading(state) {
      state.status = "loading";
      state.error = null;
      state.fieldErrors = [];
    },
    setCredentials(state, action) {
      const { user, accessToken } = action.payload;
      if (user !== undefined) {
        state.user = user;
      }
      if (accessToken !== undefined) {
        state.accessToken = accessToken;
      }
      state.status = "authenticated";
      state.isInitializing = false;
      state.error = null;
      state.fieldErrors = [];
      state.lastRefreshedAt = new Date().toISOString();
    },
    setAuthError(state, action) {
      const { message, fieldErrors = [] } = action.payload;
      state.status = "error";
      state.error = message;
      state.fieldErrors = fieldErrors;
    },
    clearAuthError(state) {
      state.error = null;
      state.fieldErrors = [];
      if (state.status === "error") {
        state.status = state.accessToken ? "authenticated" : "idle";
      }
    },
    clearCredentials(state) {
      state.user = null;
      state.accessToken = null;
      state.status = "idle";
      state.isInitializing = false;
      state.error = null;
      state.fieldErrors = [];
      state.lastRefreshedAt = null;
    },
    finishInitialization(state) {
      state.isInitializing = false;
      if (state.status === "loading") {
        state.status = state.accessToken ? "authenticated" : "idle";
      }
    },
  },
});

export const {
  setAuthLoading,
  setCredentials,
  setAuthError,
  clearAuthError,
  clearCredentials,
  finishInitialization,
} = authSlice.actions;

export const selectAuthUser = (state) => state.auth.user;
export const selectAccessToken = (state) => state.auth.accessToken;
export const selectIsAuthenticated = (state) =>
  Boolean(state.auth.user && state.auth.accessToken);
export const selectIsInitializing = (state) => state.auth.isInitializing;
export const selectAuthStatus = (state) => state.auth.status;
export const selectAuthError = (state) => state.auth.error;
export const selectAuthFieldErrors = (state) => state.auth.fieldErrors;
export const selectLastRefreshedAt = (state) => state.auth.lastRefreshedAt;

export default authSlice.reducer;
