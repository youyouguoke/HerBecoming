import { encode as encodeJwt } from "next-auth/jwt";
import { prisma } from "../../web/lib/db/prisma";
import { migrateAnonymousSessionToUser } from "../../web/lib/auth/migrate";

type GoogleEnv = {
  GOOGLE_CLIENT_ID: string;
  GOOGLE_CLIENT_SECRET: string;
  NEXTAUTH_SECRET: string;
  NEXTAUTH_URL: string;
};

const OAUTH_COOKIE = "hb-google-oauth";
const SESSION_MAX_AGE = 30 * 24 * 60 * 60; // 30 days
const CALLBACK_PATH = "/api/auth/callback/google";

function base64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function randomToken(size = 32): string {
  const bytes = new Uint8Array(size);
  crypto.getRandomValues(bytes);
  return base64Url(bytes);
}

async function pkceChallenge(verifier: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  return base64Url(new Uint8Array(digest));
}

function parseCookies(header: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx > 0) out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  }
  return out;
}

function serializeCookie(name: string, value: string, maxAge: number, domain?: string): string {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    "Path=/",
    `Max-Age=${maxAge}`,
    "HttpOnly",
    "Secure",
    "SameSite=Lax",
  ];
  if (domain) parts.push(`Domain=${domain}`);
  return parts.join("; ");
}

function redirect(url: string, cookies: string[] = []): Response {
  const headers = new Headers({ Location: url, "Cache-Control": "no-store" });
  for (const c of cookies) headers.append("Set-Cookie", c);
  return new Response(null, { status: 302, headers });
}

/**
 * Native WebCrypto + fetch Google OAuth start (replaces NextAuth openid-client
 * which relies on Node `got` streams that are unsupported in workerd).
 */
export async function handleGoogleSignIn(req: Request, env: GoogleEnv): Promise<Response> {
  const url = new URL(req.url);
  let customState = url.searchParams.get("state") || "";
  let callbackUrl = url.searchParams.get("callbackUrl") || "";
  let wantsJson = false;

  if (req.method === "POST") {
    const form = new URLSearchParams(await req.text());
    customState = form.get("state") || customState;
    callbackUrl = form.get("callbackUrl") || callbackUrl;
    wantsJson = form.get("json") === "true";
  }

  const codeVerifier = randomToken(48);
  const state = randomToken(32);
  const codeChallenge = await pkceChallenge(codeVerifier);
  const cookiePayload = JSON.stringify({ state, codeVerifier, customState, callbackUrl });

  const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authUrl.searchParams.set("client_id", env.GOOGLE_CLIENT_ID);
  authUrl.searchParams.set("redirect_uri", `${env.NEXTAUTH_URL}${CALLBACK_PATH}`);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", "openid email profile");
  authUrl.searchParams.set("state", state);
  authUrl.searchParams.set("code_challenge", codeChallenge);
  authUrl.searchParams.set("code_challenge_method", "S256");

  const oauthCookie = serializeCookie(OAUTH_COOKIE, cookiePayload, 600, "api.herbecoming.app");
  if (wantsJson) {
    return Response.json(
      { url: authUrl.toString() },
      { status: 200, headers: { "Set-Cookie": oauthCookie, "Cache-Control": "no-store" } }
    );
  }
  return redirect(authUrl.toString(), [oauthCookie]);
}

export async function handleGoogleCallback(req: Request, env: GoogleEnv): Promise<Response> {
  const url = new URL(req.url);
  const oauthError = url.searchParams.get("error");
  if (oauthError) {
    console.error("[google-auth] provider error:", oauthError);
    return redirect("https://herbecoming.app/chat?auth_error=oauth");
  }

  const code = url.searchParams.get("code");
  const returnedState = url.searchParams.get("state");
  const rawCookie = parseCookies(req.headers.get("cookie"))[OAUTH_COOKIE];
  const clearOauth = serializeCookie(OAUTH_COOKIE, "", 0, "api.herbecoming.app");

  if (!code || !returnedState || !rawCookie) {
    return redirect("https://api.herbecoming.app/api/auth/error?error=OAuthCallback", [clearOauth]);
  }

  let stored: { state: string; codeVerifier: string; customState: string; callbackUrl: string };
  try {
    stored = JSON.parse(rawCookie);
  } catch {
    return redirect("https://api.herbecoming.app/api/auth/error?error=OAuthCallback", [clearOauth]);
  }

  if (stored.state !== returnedState) {
    console.error("[google-auth] state mismatch");
    return redirect("https://api.herbecoming.app/api/auth/error?error=OAuthCallback", [clearOauth]);
  }

  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: env.GOOGLE_CLIENT_ID,
        client_secret: env.GOOGLE_CLIENT_SECRET,
        code,
        code_verifier: stored.codeVerifier,
        grant_type: "authorization_code",
        redirect_uri: `${env.NEXTAUTH_URL}${CALLBACK_PATH}`,
      }),
    });

    if (!tokenRes.ok) {
      const detail = await tokenRes.text();
      console.error("[google-auth] token exchange failed:", tokenRes.status, detail.slice(0, 200));
      return redirect("https://api.herbecoming.app/api/auth/error?error=OAuthCallback", [clearOauth]);
    }

    const tokens = (await tokenRes.json()) as {
      access_token: string;
      expires_in?: number;
      id_token?: string;
      refresh_token?: string;
      scope?: string;
      token_type?: string;
    };

    let profile: { sub: string; email?: string; name?: string; picture?: string } | null = null;
    const userinfoRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    });
    if (userinfoRes.ok) {
      profile = (await userinfoRes.json()) as typeof profile;
    } else if (tokens.id_token) {
      const payload = tokens.id_token.split(".")[1];
      const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
      profile = JSON.parse(atob(normalized));
    }

    if (!profile?.sub || !profile.email) {
      console.error("[google-auth] missing profile/email");
      return redirect("https://api.herbecoming.app/api/auth/error?error=OAuthCallback", [clearOauth]);
    }

    let user = await prisma.user.findUnique({ where: { email: profile.email } });
    if (user) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: { name: profile.name ?? user.name, image: profile.picture ?? user.image },
      });
    } else {
      user = await prisma.user.create({
        data: { email: profile.email, name: profile.name ?? null, image: profile.picture ?? null },
      });
    }

    const existingAccount = await prisma.account.findUnique({
      where: { provider_providerAccountId: { provider: "google", providerAccountId: profile.sub } },
    });
    const accountData = {
      userId: user.id,
      type: "oauth",
      provider: "google",
      providerAccountId: profile.sub,
      refresh_token: tokens.refresh_token ?? existingAccount?.refresh_token ?? null,
      access_token: tokens.access_token,
      expires_at: Math.floor(Date.now() / 1000) + (tokens.expires_in ?? 3600),
      token_type: tokens.token_type ?? "Bearer",
      scope: tokens.scope ?? null,
      id_token: tokens.id_token ?? null,
    };
    if (existingAccount) {
      await prisma.account.delete({ where: { id: existingAccount.id } });
    }
    await prisma.account.create({ data: accountData });

    if (stored.customState) {
      try {
        const parsed = JSON.parse(stored.customState);
        if (parsed?.anonymousSessionId) {
          await migrateAnonymousSessionToUser(parsed.anonymousSessionId, user.id);
        }
      } catch (err) {
        console.error("[google-auth] anonymous migration failed:", err);
      }
    }

    const sessionJwt = await encodeJwt({
      token: { sub: user.id, email: user.email, name: user.name, picture: user.image },
      secret: env.NEXTAUTH_SECRET,
    });

    const target =
      stored.callbackUrl && stored.callbackUrl.startsWith("https://herbecoming.app")
        ? stored.callbackUrl
        : "https://herbecoming.app/chat";

    return redirect(target, [
      clearOauth,
      serializeCookie("next-auth.session-token", sessionJwt, SESSION_MAX_AGE, ".herbecoming.app"),
    ]);
  } catch (err) {
    console.error("[google-auth] callback error:", err);
    return redirect("https://api.herbecoming.app/api/auth/error?error=OAuthCallback", [clearOauth]);
  }
}
