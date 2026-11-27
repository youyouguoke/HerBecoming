"use client";

import { useEffect } from "react";

/**
 * Fires a Plausible custom event ("Start a Conversation Click") whenever a
 * link to the A Mentor dialogue space (/mentor or /chat) is clicked, tagging
 * the event with the CTA's visible text so each entry point is distinguishable
 * in Plausible. Uses document-level delegation so it survives client-side
 * navigation and needs no per-button wiring.
 */
export function CtaTracker() {
  useEffect(() => {
    const w = window as unknown as { plausible?: ((...args: unknown[]) => void) & { q?: unknown[] } };
    // Queue shim so clicks before the Plausible script loads are not lost.
    w.plausible =
      w.plausible ||
      function (...args: unknown[]) {
        (w.plausible!.q = w.plausible!.q || []).push(args);
      };

    function onClick(e: MouseEvent) {
      const anchor = (e.target as HTMLElement | null)?.closest?.(
        'a[href^="/mentor"], a[href^="/chat"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const isSuggestedQuestion = href.startsWith("/chat?q=");
      const cta = isSuggestedQuestion
        ? "Suggested Question"
        : (anchor.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60) || "(no text)";
      w.plausible!("Start a Conversation Click", { props: { cta, href } });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
