import NextAuth, { getServerSession, type Session } from "next-auth";
import { getToken } from "next-auth/jwt";
import { AsyncLocalStorage } from "async_hooks";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/db/prisma";
import { migrateAnonymousSessionToUser } from "@/lib/auth/migrate";

/** Request scope for non-Next runtimes (Cloudflare Workers / Hono). */
export const authRequestStore = new AsyncLocalStorage<Request>();

function parseCookieHeader(header: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}

let cachedOptions: any = null;

/** Lazy factory so Worker secrets injected at fetch() time are respected. */
export function getAuthOptions() {
  if (cachedOptions) return cachedOptions;

  cachedOptions = {
    adapter: PrismaAdapter(prisma),
    providers: [
      GoogleProvider({
        clientId: process.env.GOOGLE_CLIENT_ID || "",
        clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        allowDangerousEmailAccountLinking: true,
      }),
    ],
    session: {
      strategy: "jwt" as const,
      maxAge: 30 * 24 * 60 * 60,
    },
    logger: {
      error(code: any, ...args: any[]) {
        console.error("[auth][ERROR]", code, ...args);
      },
      warn(code: any, ...args: any[]) {
        console.warn("[auth][WARN]", code, ...args);
      },
      debug(code: any, ...args: any[]) {
        // silent in production
      },
    },
    callbacks: {
      async signIn({ user, account }: any) {
        try {
          const rawState = account?.state as string | undefined;
          if (rawState && user.id) {
            const parsed = JSON.parse(rawState);
            if (parsed?.anonymousSessionId) {
              await migrateAnonymousSessionToUser(parsed.anonymousSessionId, user.id);
            }
          }
        } catch (err) {
          console.error("[auth] Failed to migrate anonymous session:", err);
        }
        return true;
      },
      async jwt({ token, user }: any) {
        if (user) {
          token.sub = user.id;
          token.email = user.email;
          token.name = user.name;
          token.picture = user.image;
        }
        return token;
      },
      async session({ session, token }: any) {
        if (token?.sub) {
          session.user.id = token.sub;
        }
        return session;
      },
      async redirect({ url, baseUrl }: any) {
        // After OAuth callback, always redirect to the frontend
        // The callbackUrl cookie often gets overwritten to api.herbecoming.app
        // during the CSRF exchange, so we force redirect to the frontend
        if (url.startsWith("https://herbecoming.app")) {
          return url;
        }
        // For any other URL (including api.herbecoming.app), go to chat
        return "https://herbecoming.app/chat";
      },
    },
    trustHost: true,
    cookies: {
      sessionToken: {
        name: "next-auth.session-token",
        options: {
          httpOnly: true,
          sameSite: "lax" as const,
          path: "/",
          secure: true,
          domain: ".herbecoming.app",
        },
      },
      callbackUrl: {
        name: "next-auth.callback-url",
        options: {
          httpOnly: true,
          sameSite: "lax" as const,
          path: "/",
          secure: true,
          domain: ".herbecoming.app",
        },
      },
      csrfToken: {
        name: "next-auth.csrf-token",
        options: {
          httpOnly: true,
          sameSite: "lax" as const,
          path: "/",
          secure: true,
          domain: ".herbecoming.app",
        },
      },
    },
    secret: process.env.NEXTAUTH_SECRET,
  };
  return cachedOptions;
}

let cachedHandler: ReturnType<typeof NextAuth> | null = null;
function getNextAuthHandler() {
  if (!cachedHandler) cachedHandler = NextAuth(getAuthOptions() as any);
  return cachedHandler;
}

export const GET: typeof NextAuth = (...args: any[]) => getNextAuthHandler()(...args);
export const POST: typeof NextAuth = (...args: any[]) => getNextAuthHandler()(...args);

export type AuthSession = Omit<Session, "user"> & {
  user: { id: string; name?: string | null; email?: string | null; image?: string | null };
};

export async function auth(): Promise<AuthSession | null> {
  const scopedReq = authRequestStore.getStore();
  if (scopedReq) {
    const token = await getToken({
      req: {
        headers: scopedReq.headers,
        cookies: parseCookieHeader(scopedReq.headers.get("cookie")),
      } as any,
      secret: process.env.NEXTAUTH_SECRET,
      cookieName: "next-auth.session-token",
      secureCookie: true,
    });
    if (!token?.sub) return null;
    return {
      user: {
        id: token.sub,
        email: token.email as string | undefined,
        name: token.name as string | undefined,
        image: token.picture as string | undefined,
      },
      expires: token.exp ? new Date(Number(token.exp) * 1000).toISOString() : "",
    };
  }
  return getServerSession(getAuthOptions()) as Promise<AuthSession | null>;
}

export type AuthUser = {
  id: string;
  email?: string | null;
  name?: string | null;
  image?: string | null;
};
