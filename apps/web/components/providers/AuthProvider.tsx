"use client";

import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";

interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Static export with Cloudflare Pages Functions proxying /api/* to the backend.
 * Let NextAuth's SessionProvider fetch /api/auth/session itself so the
 * useSession() hook correctly transitions from "loading" to "authenticated".
 */
export function AuthProvider({ children }: AuthProviderProps) {
  return (
    <SessionProvider
      refetchOnWindowFocus={false}
      refetchInterval={0}
    >
      {children}
    </SessionProvider>
  );
}
