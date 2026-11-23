"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import { nanoid } from "nanoid";
import { ChatMessage, ChatResponse, ChatStatus, UsageState } from "@/lib/chat/types";

const DAILY_FREE_LIMIT_ANON = 10;
const DAILY_FREE_LIMIT_USER=30;
function getDailyLimit(isAuthenticated: boolean): number {
  return isAuthenticated ? DAILY_FREE_LIMIT_USER : DAILY_FREE_LIMIT_ANON;
}
const STORAGE_KEY = "herbecoming:guest";
const MESSAGES_STORAGE_KEY = "herbecoming:messages";

interface GuestContext {
  sessionId: string;
  conversationId?: string;
  usedCount: number;
  lastUsedDate?: string; // ISO date YYYY-MM-DD, for daily reset
}

interface ConversationSummary {
  id: string;
  title: string | null;
  updatedAt: string;
}

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function loadGuestContext(): GuestContext | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const ctx = JSON.parse(raw) as GuestContext;
    // Reset daily free quota if the stored date is not today
    if (ctx.lastUsedDate && ctx.lastUsedDate !== getTodayKey()) {
      ctx.usedCount = 0;
      ctx.lastUsedDate = getTodayKey();
    }
    return ctx;
  } catch {
    return null;
  }
}

function saveGuestContext(ctx: GuestContext) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ctx));
}

function loadLocalMessages(): ChatMessage[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(MESSAGES_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ChatMessage[];
  } catch {
    return null;
  }
}

function saveLocalMessages(messages: ChatMessage[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messages));
}

function apiUrl(): string {
  // Use same-origin proxy so session cookies are sent automatically.
  return "";
}

async function fetchHistory(sessionId: string, conversationId: string): Promise<ChatMessage[]> {
  try {
    const endpoint = `/api/chat/history?type=messages&sessionId=${encodeURIComponent(sessionId)}&conversationId=${encodeURIComponent(conversationId)}`;
    const res = await fetch(endpoint, { credentials: "include" });
    if (!res.ok) return [];
    const data = await res.json();
    return data.messages || [];
  } catch {
    return [];
  }
}

async function fetchConversations(): Promise<ConversationSummary[]> {
  try {
    const endpoint = "/api/chat/history?type=conversations";
    const res = await fetch(endpoint, { credentials: "include" });
    if (!res.ok) return [];
    const data = await res.json();
    return data.conversations || [];
  } catch {
    return [];
  }
}

export function useChat() {
  const { status: authStatus, data: authData } = useSession();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string>("");
  const [conversationId, setConversationId] = useState<string>("");
  const [usedCount, setUsedCount] = useState(0);
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [showLoginWall, setShowLoginWall] = useState(false);

  const isAuthenticated = authStatus === "authenticated";

  const openLoginWall = useCallback(() => setShowLoginWall(true), []);
  const closeLoginWall = useCallback(() => setShowLoginWall(false), []);

  const clearUrlParams = useCallback(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    let changed = false;
    if (url.searchParams.has("new")) {
      url.searchParams.delete("new");
      changed = true;
    }
    if (url.searchParams.has("history")) {
      url.searchParams.delete("history");
      changed = true;
    }
    if (changed) {
      window.history.replaceState({}, "", url.toString());
    }
  }, []);

  const startNewConversation = useCallback(() => {
    setMessages([]);
    setConversationId("");
    setStatus("idle");
    setError(null);
    const newSessionId = nanoid();
    setSessionId(newSessionId);
    saveGuestContext({ sessionId: newSessionId, usedCount: 0, lastUsedDate: getTodayKey() });
    if (typeof window !== "undefined") {
      localStorage.removeItem(MESSAGES_STORAGE_KEY);
    }
    clearUrlParams();
  }, [clearUrlParams]);

  const loadConversation = useCallback(async (id: string) => {
    if (!id) return;
    setStatus("idle");
    setError(null);

    if (!isAuthenticated) {
      // Anonymous: load from local storage only
      const local = loadLocalMessages();
      if (local && local.length > 0 && local[0]?.conversationId === id) {
        setMessages(local);
        setConversationId(id);
      }
      return;
    }

    // Authenticated: fetch from server
    try {
      const endpoint = `/api/chat/history?type=messages&conversationId=${encodeURIComponent(id)}`;
      const res = await fetch(endpoint, { credentials: "include" });
      if (!res.ok) return;
      const data = await res.json();
      const loaded: ChatMessage[] = (data.messages || []).map((m: any) => ({
        id: m.id,
        role: m.role,
        content: m.content,
        intent: m.intent || undefined,
        conversationId: id,
        messageId: m.id,
        createdAt: m.createdAt,
      }));
      setMessages(loaded);
      setConversationId(id);
      saveLocalMessages(loaded);
    } catch (err) {
      console.error("[useChat] loadConversation failed:", err);
    }
  }, [isAuthenticated]);

  const loadConversations = useCallback(async () => {
    if (!isAuthenticated) {
      const local = loadLocalMessages();
      if (local && local.length > 0 && local[0]?.conversationId) {
        setConversations([
          {
            id: local[0].conversationId,
            title: null,
            updatedAt: new Date().toISOString(),
          },
        ]);
      }
      return;
    }
    const list = await fetchConversations();
    setConversations(list);
  }, [isAuthenticated]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const wantNew = params.get("new") === "1";
    if (wantNew) {
      setMessages([]);
      setConversationId("");
      const newSessionId = nanoid();
      setSessionId(newSessionId);
      saveGuestContext({ sessionId: newSessionId, usedCount: 0, lastUsedDate: getTodayKey() });
      localStorage.removeItem(MESSAGES_STORAGE_KEY);
      clearUrlParams();
      return;
    }

    const ctx = loadGuestContext();
    if (ctx) {
      setSessionId(ctx.sessionId);
      if (ctx.conversationId) setConversationId(ctx.conversationId);
      setUsedCount(ctx.usedCount || 0);
      // Only fetch anonymous conversation history when not logged in.
      // After login, the conversation is migrated to the user account and
      // anonymousSessionId is cleared, so the anonymous history endpoint
      // would return 403. Logged-in users load their history via
      // loadConversations/loadConversation instead.
      if (ctx.conversationId && ctx.sessionId && !isAuthenticated) {
        fetchHistory(ctx.sessionId, ctx.conversationId).then((serverMessages) => {
          if (serverMessages && serverMessages.length > 0) {
            setMessages(serverMessages);
            saveLocalMessages(serverMessages);
          } else {
            const local = loadLocalMessages();
            if (local && local.length > 0) {
              setMessages(local);
            }
          }
        });
      }
    } else {
      const newSessionId = nanoid();
      setSessionId(newSessionId);
      saveGuestContext({ sessionId: newSessionId, usedCount: 0, lastUsedDate: getTodayKey() });
    }
  }, [isAuthenticated, clearUrlParams]);

  // Load conversation list when auth state becomes known
  useEffect(() => {
    if (authStatus === "authenticated") {
      loadConversations();
    }
  }, [authStatus, loadConversations]);

  const usage: UsageState = useMemo(() => {
    const limit = getDailyLimit(isAuthenticated);
    return {
      used: usedCount,
      remaining: Math.max(0, limit - usedCount),
      limit,
    };
  }, [usedCount, isAuthenticated]);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!sessionId || !content.trim()) return;

      // Anonymous users: prompt sign-in after guest quota is reached
      if (!isAuthenticated && usedCount >= DAILY_FREE_LIMIT_ANON) {
        openLoginWall();
        return;
      }

      const userMessage: ChatMessage = {
        id: nanoid(),
        role: "user",
        content: content.trim(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setStatus("sending");
      setError(null);

      try {
        const endpoint = "/api/chat";
        const res = await fetch(endpoint, {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId,
            messageId: conversationId || undefined,
            content: userMessage.content,
            anonymous: !isAuthenticated,
          }),
        });

        if (res.status === 429) {
          setStatus("rate_limited");
          setUsedCount(DAILY_FREE_LIMIT_ANON);
          saveGuestContext({
            sessionId,
            conversationId,
            usedCount: DAILY_FREE_LIMIT_ANON,
            lastUsedDate: getTodayKey(),
          });
          return;
        }

        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || "Something went wrong.");
        }

        const data: ChatResponse = await res.json();

        if (data.safetyStatus === "crisis") {
          setStatus("crisis");
          return;
        }

        const assistantMessage: ChatMessage = {
          id: nanoid(),
          role: "assistant",
          content: data.answer,
          intent: data.intent,
          retrievedKnowledgeIds: data.knowledgeNodesUsed,
          memoryIds: data.memoriesUsed,
          conversationId: data.conversationId,
          messageId: data.assistantMessageId || nanoid(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
        setConversationId(data.conversationId);
        setSessionId(data.sessionId);
        setUsedCount((prev) => {
          const next = prev + 1;
          saveGuestContext({
            sessionId: data.sessionId,
            conversationId: data.conversationId,
            usedCount: next,
            lastUsedDate: getTodayKey(),
          });
          return next;
        });

        // Refresh conversation list for logged-in users
        if (isAuthenticated) {
          loadConversations();
        }

        setStatus("idle");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
        setStatus("error");
      }
    },
    [sessionId, conversationId, isAuthenticated, loadConversations, openLoginWall]
  );

  const retry = useCallback(() => {
    setStatus("idle");
    setError(null);
  }, []);

  const submitFeedback = useCallback(
    async (messageId: string, helpful: boolean) => {
      if (!isAuthenticated || !messageId) return false;
      try {
        const endpoint = "/api/chat/feedback";
        const res = await fetch(endpoint, {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messageId, helpful }),
        });
        if (!res.ok) return false;
        setMessages((prev) =>
          prev.map((m) =>
            m.messageId === messageId || m.id === messageId
              ? { ...m, feedback: { ...(m.feedback || {}), helpful } }
              : m
          )
        );
        return true;
      } catch (err) {
        console.error("[useChat] submitFeedback failed:", err);
        return false;
      }
    },
    [isAuthenticated]
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (messages.length > 0) {
      saveLocalMessages(messages);
    }
  }, [messages]);

  const isRateLimited = (!isAuthenticated && usedCount >= DAILY_FREE_LIMIT_ANON) || (isAuthenticated && usedCount >= DAILY_FREE_LIMIT_USER);

  return {
    messages,
    status,
    error,
    usage,
    isRateLimited,
    sendMessage,
    retry,
    startNewConversation,
    loadConversation,
    loadConversations,
    submitFeedback,
    conversations,
    sessionId,
    conversationId,
    isAuthenticated,
    showLoginWall,
    openLoginWall,
    closeLoginWall,
  };
}

export type ChatHook = ReturnType<typeof useChat>;
