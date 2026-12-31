import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  activeConversationId: null,
  status: "idle",
};

/**
 * Layer 3 (State): Redux Toolkit slice scaffold for the future conversation feature.
 */
const conversationSlice = createSlice({
  name: "conversation",
  initialState,
  reducers: {
    resetConversations() {
      return initialState;
    },
  },
});

export const { resetConversations } = conversationSlice.actions;

export const selectConversations = (state) => state.conversation.items;
export const selectActiveConversationId = (state) =>
  state.conversation.activeConversationId;

export default conversationSlice.reducer;
