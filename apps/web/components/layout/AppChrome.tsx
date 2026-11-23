"use client";

import { usePathname } from "next/navigation";
import { GlobalHeader } from "@/components/ui/GlobalHeader";
import { SiteHeader } from "@/components/layout/SiteHeader";

/**
 * Route-aware chrome: the legacy AI chat keeps its original full-screen
 * header (conversation switcher etc.), every other route gets the 2.0
 * editorial site header.
 */
export function AppChrome() {
  const pathname = usePathname();
  if (pathname === "/chat") return <GlobalHeader />;
  return <SiteHeader />;
}
