"use client";

import { useEffect, useRef } from "react";

/**
 * Sticky 1px plum reading-progress bar pinned directly beneath the fixed
 * SiteHeader (top-20). Matches digest §02.A.0. The SiteHeader renders its own
 * site-wide 2px ochre progress line; on article pages we hide that one so the
 * two indicators never stack (restored on unmount).
 */
export function ReadingProgressBar() {
  const indicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const headerBar = document.getElementById("reading-progress");
    if (headerBar) headerBar.style.display = "none";
    return () => {
      if (headerBar) headerBar.style.display = "";
    };
  }, []);

  useEffect(() => {
    const indicator = indicatorRef.current;
    if (!indicator) return;
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      indicator.style.width = `${pct}%`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="sticky top-20 z-40 w-full h-px bg-outline-variant overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={indicatorRef}
        id="scroll-progress-indicator"
        className="h-full bg-primary transition-all duration-150 w-0"
      />
    </div>
  );
}
