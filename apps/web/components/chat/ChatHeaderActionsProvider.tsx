"use client";

import { createContext, useContext, useState, ReactNode, useCallback } from "react";

export interface ChatHeaderActions {
  onNewConversation?: () => void;
  onToggleHistory?: () => void;
  isHistoryOpen?: boolean;
  isAuthenticated?: boolean;
}

const ChatHeaderActionsContext = createContext<{
  actions: ChatHeaderActions;
  setChatHeaderActions: (actions: ChatHeaderActions) => void;
} | null>(null);

export function ChatHeaderActionsProvider({ children }: { children: ReactNode }) {
  const [actions, setActions] = useState<ChatHeaderActions>({});

  const setChatHeaderActions = useCallback((next: ChatHeaderActions) => {
    setActions((prev) => ({ ...prev, ...next }));
  }, []);

  return (
    <ChatHeaderActionsContext.Provider value={{ actions, setChatHeaderActions }}>
      {children}
    </ChatHeaderActionsContext.Provider>
  );
}

export function useChatHeaderActions() {
  const ctx = useContext(ChatHeaderActionsContext);
  if (!ctx) {
    throw new Error("useChatHeaderActions must be used within ChatHeaderActionsProvider");
  }
  return ctx;
}
