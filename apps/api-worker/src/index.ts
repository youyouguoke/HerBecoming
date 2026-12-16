import { Hono } from "hono";
import { authRequestStore, GET as authHandlerGet, POST as authHandlerPost } from "../../web/lib/auth";
import type { NextRequest } from "next/server";
import { handleChatPost } from "../../web/app/api/chat/route";
import { GET as historyGet, OPTIONS as historyOptions } from "../../web/app/api/chat/history/route";
import { POST as feedbackPost, OPTIONS as feedbackOptions } from "../../web/app/api/chat/feedback/route";
import {
  GET as decisionsGet,
  POST as decisionsPost,
  OPTIONS as decisionsOptions,
} from "../../web/app/api/journal/decisions/route";
import { corsHeaders } from "../../web/lib/cors";

type Bindings = {
  DATABASE_URL: string;
  NEXTAUTH_SECRET: string;
  NEXTAUTH_URL: string;
  GOOGLE_CLIENT_ID: string;
  GOOGLE_CLIENT_SECRET: string;
  KIMI_BASE_URL: string;
  KIMI_API_KEY: string;
  KIMI_MODEL: string;
};

const app = new Hono<{ Bindings: Bindings }>();

function syncEnv(env: Bindings) {
  for (const [key, value] of Object.entries(env)) {
    if (typeof value === "string") process.env[key] = value;
  }
}

app.options("/api/*", (c) => {
  return new Response(null, { status: 204, headers: corsHeaders(c.req.header("origin") ?? null) });
});

app.all("/api/auth/*", async (c) => {
  syncEnv(c.env);
  const segments = new URL(c.req.url).pathname.split("/").slice(3);
  const ctx = { params: { nextauth: segments } };
  if (c.req.method === "GET") return (authHandlerGet as any)(c.req.raw, ctx);
  return (authHandlerPost as any)(c.req.raw, ctx);
});

app.post("/api/chat", async (c) => {
  syncEnv(c.env);
  const req = c.req.raw;
  return authRequestStore.run(req, () =>
    handleChatPost(req as NextRequest, (task) => c.executionCtx.waitUntil(task))
  );
});

app.get("/api/chat/history", (c) => {
  syncEnv(c.env);
  const req = c.req.raw;
  return authRequestStore.run(req, () => historyGet(req as NextRequest));
});

app.post("/api/chat/feedback", (c) => {
  syncEnv(c.env);
  const req = c.req.raw;
  return authRequestStore.run(req, () => feedbackPost(req as NextRequest));
});

app.get("/api/journal/decisions", (c) => {
  syncEnv(c.env);
  const req = c.req.raw;
  return authRequestStore.run(req, () => decisionsGet(req as NextRequest));
});

app.post("/api/journal/decisions", (c) => {
  syncEnv(c.env);
  const req = c.req.raw;
  return authRequestStore.run(req, () => decisionsPost(req as NextRequest));
});

app.onError((err, c) => {
  console.error("[api-worker] error:", err);
  return Response.json(
    { error: "Internal server error", details: String(err) },
    { status: 500, headers: corsHeaders(c.req.header("origin") ?? null) }
  );
});

export default app;
