import { useSelector } from "react-redux";
import {
  selectActiveConversationId,
  selectConversations,
} from "../state/conversation.slice.js";

/**
 * Layer 1 (Hooks): Placeholder hook connecting conversation Redux state and API.
 */
export function useConversation() {
  const conversations = useSelector(selectConversations);
  const activeConversationId = useSelector(selectActiveConversationId);

  return {
    conversations,
    activeConversationId,
    isChatEnabled: false,
  };
}
