import { configureStore } from "@reduxjs/toolkit";
import authReducer, {
  clearCredentials,
  setCredentials,
} from "../features/auth/state/auth.slice.js";
import conversationReducer from "../features/conversation/state/conversation.slice.js";
import { configureAxiosAuth } from "../shared/api/axiosClient.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    conversation: conversationReducer,
  },
});

configureAxiosAuth({
  getToken: () => store.getState().auth.accessToken,
  onRefreshed: (payload) => store.dispatch(setCredentials(payload)),
  onExpired: () => store.dispatch(clearCredentials()),
});
