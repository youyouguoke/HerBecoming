import { Hono } from "hono";
import NextAuth from "next-auth";
import { parse as parseCookie, serialize as serializeCookie } from "cookie";
import { authRequestStore, getAuthOptions } from "../../web/lib/auth";
import { handleChatPost } from "../../web/app/api/chat/route";
import { GET as historyGet, OPTIONS as historyOptions } from "../../web/app/api/chat/history/route";
import { POST as feedbackPost, OPTIONS as feedbackOptions } from "../../web/app/api/chat/feedback/route";
import {
  GET as decisionsGet,
  POST as decisionsPost,
  OPTIONS as decisionsOptions,
} from "../../web/app/api/journal/decisions/route";
import { corsHeaders } from "../../web/lib/cors";
import { setCloudBindings } from "../../web/lib/db/prisma";
import { handleGoogleCallback, handleGoogleSignIn } from "./google-auth";
import type { D1DatabaseBinding, VectorizeIndexBinding } from "../../web/lib/db/d1";

type Bindings = {
  DB: D1DatabaseBinding;
  VECTORIZE?: VectorizeIndexBinding;
  DATABASE_URL?: string;
  NEXTAUTH_SECRET: string;
  NEXTAUTH_URL: string;
  GOOGLE_CLIENT_ID: string;
  GOOGLE_CLIENT_SECRET: string;
  KIMI_BASE_URL: string;
  KIMI_API_KEY: string;
  KIMI_MODEL: string;
  KIMI_RELAY_SECRET?: string;
};

const app = new Hono<{ Bindings: Bindings }>();

function syncEnv(env: Bindings) {
  for (const [key, value] of Object.entries(env)) {
    if (typeof value === "string") process.env[key] = value;
  }
  setCloudBindings({ DB: env.DB, VECTORIZE: env.VECTORIZE });
}

app.options("/api/*", (c) => {
  return new Response(null, { status: 204, headers: corsHeaders(c.req.header("origin") ?? null) });
});

/** Bridge Web Request -> NextAuth Pages API handler (avoids Next's next/headers dependency). */
async function handleAuthRequest(req: Request) {
  const url = new URL(req.url);
  const nextauth = url.pathname.split("/").slice(3);
  const headers: Record<string, string> = {};
  req.headers.forEach((value, key) => {
    headers[key] = value;
  });
  headers.host = url.host;
  headers["x-forwarded-host"] = url.host;
  headers["x-forwarded-proto"] = url.protocol.replace(":", "");

  let body: any;
  if (req.method === "POST") {
    const contentType = req.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      body = await req.json().catch(() => undefined);
    } else if (contentType.includes("application/x-www-form-urlencoded")) {
      const text = await req.text();
      body = Object.fromEntries(new URLSearchParams(text));
    }
  }

  const query: Record<string, any> = Object.fromEntries(url.searchParams);
  query.nextauth = nextauth;

  const headerObj: Record<string, string[]> = {};
  let statusCode = 200;
  let responseBody: string | null = null;
  const resShim: any = {
    statusCode,
    status(n: number) {
      statusCode = n;
      return resShim;
    },
    getHeader: (name: string) => headerObj[name.toLowerCase()] ?? [],
    setHeader: (name: string, value: string | number | string[]) => {
      headerObj[name.toLowerCase()] = Array.isArray(value) ? value : [String(value)];
    },
    send: (data: any) => {
      responseBody = data == null ? null : typeof data === "string" ? data : JSON.stringify(data);
    },
    json: (data: any) => {
      responseBody = JSON.stringify(data);
    },
    end: () => {},
  };

  const handler = NextAuth(getAuthOptions() as any);
  await (handler as any)(
    {
      query,
      body,
      headers,
      cookies: parseCookie(req.headers.get("cookie") ?? ""),
      method: req.method,
    },
    resShim
  );

  const responseHeaders = new Headers();
  for (const [name, values] of Object.entries(headerObj)) {
    const value = values.length > 1 && name !== "set-cookie" ? values.join(", ") : values[0];
    if (name === "set-cookie") {
      for (const v of values) responseHeaders.append("Set-Cookie", v);
    } else {
      responseHeaders.set(name, value);
    }
  }
  return new Response(statusCode === 204 ? null : responseBody, {
    status: statusCode,
    headers: responseHeaders,
  });
}

app.all("/api/auth/*", async (c) => {
  syncEnv(c.env);
  const pathname = new URL(c.req.url).pathname;
  if (pathname === "/api/auth/signin/google") {
    return handleGoogleSignIn(c.req.raw, c.env);
  }
  if (pathname === "/api/auth/callback/google") {
    return handleGoogleCallback(c.req.raw, c.env);
  }
  return handleAuthRequest(c.req.raw);
});

app.post("/api/chat", async (c) => {
  syncEnv(c.env);
  const req = c.req.raw;
  return authRequestStore.run(req, () =>
    handleChatPost(req, (task) => c.executionCtx.waitUntil(task))
  );
});

app.get("/api/chat/history", (c) => {
  syncEnv(c.env);
  const req = c.req.raw;
  return authRequestStore.run(req, () => historyGet(req));
});

app.post("/api/chat/feedback", (c) => {
  syncEnv(c.env);
  const req = c.req.raw;
  return authRequestStore.run(req, () => feedbackPost(req));
});

app.get("/api/journal/decisions", (c) => {
  syncEnv(c.env);
  const req = c.req.raw;
  return authRequestStore.run(req, () => decisionsGet(req));
});

app.post("/api/journal/decisions", (c) => {
  syncEnv(c.env);
  const req = c.req.raw;
  return authRequestStore.run(req, () => decisionsPost(req));
});

app.onError((err, c) => {
  console.error("[api-worker] error:", err);
  return Response.json(
    { error: "Internal server error", details: String(err) },
    { status: 500, headers: corsHeaders(c.req.header("origin") ?? null) }
  );
});

export default app;
