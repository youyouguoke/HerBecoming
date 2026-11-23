"use client";

import { createContext, useContext, ReactNode } from "react";

interface ChatHeaderContextValue {
  onNewConversation?: () => void;
  onToggleHistory?: () => void;
  isHistoryOpen?: boolean;
  isAuthenticated?: boolean;
}

const ChatHeaderContext = createContext<ChatHeaderContextValue | null>(null);

export function ChatHeaderProvider({
  children,
  onNewConversation,
  onToggleHistory,
  isHistoryOpen,
  isAuthenticated,
}: {
  children: ReactNode;
  onNewConversation?: () => void;
  onToggleHistory?: () => void;
  isHistoryOpen?: boolean;
  isAuthenticated?: boolean;
}) {
  return (
    <ChatHeaderContext.Provider value={{ onNewConversation, onToggleHistory, isHistoryOpen, isAuthenticated }}>
      {children}
    </ChatHeaderContext.Provider>
  );
}

export function useChatHeader() {
  return useContext(ChatHeaderContext);
}
