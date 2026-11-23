"use client";

import { useState, useEffect } from "react";
import { useChat } from "@/lib/hooks/useChat";
import { useChatHeaderActions } from "@/components/chat/ChatHeaderActionsProvider";
import { WelcomeState } from "./WelcomeState";
import { ConversationView } from "./ConversationView";
import { MessageComposer } from "./MessageComposer";
import { MobileNavBar } from "./MobileNavBar";
import { LoginWall } from "./LoginWall";
import { CrisisPanel } from "./CrisisPanel";
import { ConversationListPanel } from "./ConversationListPanel";

export function ChatPageContent() {
  const {
    messages,
    status,
    error,
    usage,
    isRateLimited,
    sendMessage,
    retry,
    startNewConversation,
    loadConversation,
    submitFeedback,
    conversations,
    sessionId,
    isAuthenticated,
    showLoginWall,
    closeLoginWall,
  } = useChat();

  const [listOpen, setListOpen] = useState(false);
  const isEmpty = messages.length === 0;

  // Sync chat header actions with GlobalHeader
  const { setChatHeaderActions } = useChatHeaderActions();
  useEffect(() => {
    setChatHeaderActions({
      onNewConversation: startNewConversation,
      onToggleHistory: () => setListOpen((v) => !v),
      isHistoryOpen: listOpen,
      isAuthenticated,
    });
  }, [setChatHeaderActions, startNewConversation, listOpen, isAuthenticated]);

  // Auto-open history panel when URL has ?history=1, or on desktop for logged-in users
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("history") === "1") {
      setListOpen(true);
      return;
    }
    if (
      isAuthenticated &&
      conversations.length > 0 &&
      window.innerWidth >= 768
    ) {
      setListOpen(true);
    }
  }, [isAuthenticated, conversations.length]);

  if (status === "crisis") {
    return <CrisisPanel />;
  }

  return (
    <div className="relative flex flex-col flex-1 min-h-0 bg-background text-on-background">
      {showLoginWall && <LoginWall anonymousSessionId={sessionId} onClose={closeLoginWall} />}
      <main className="flex-1 flex flex-col items-center w-full px-margin-mobile md:px-margin-desktop min-h-0 overflow-hidden">
        <ConversationListPanel
          open={listOpen}
          onClose={() => setListOpen(false)}
          conversations={conversations}
          activeId={messages[0]?.conversationId || ""}
          onSelect={(id) => {
            setListOpen(false);
            loadConversation(id);
          }}
          onNewConversation={startNewConversation}
        />
        {isEmpty ? (
          <WelcomeState onSend={sendMessage} status={status} />
        ) : (
          <ConversationView
            messages={messages}
            status={status}
            error={error}
            onRetry={retry}
            onFeedback={submitFeedback}
          />
        )}
      </main>
      {!isEmpty && (
        <MessageComposer
          onSend={sendMessage}
          status={status}
          usage={usage}
          isRateLimited={isRateLimited}
          onNewConversation={startNewConversation}
        />
      )}
      {isEmpty && <MobileNavBar />}
    </div>
  );
}
