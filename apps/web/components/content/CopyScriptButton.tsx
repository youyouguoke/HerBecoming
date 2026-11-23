"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Copies a script's verbatim articulation to the clipboard. Shows "Copied"
 * for 2.5s on success (and 2s on failure, matching the digest's catch path).
 */
export function CopyScriptButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onCopy = async () => {
    const cleaned = text.replace(/["“”]/g, "").trim();
    let succeeded = true;
    try {
      await navigator.clipboard.writeText(cleaned);
    } catch {
      succeeded = false;
    }
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(
      () => setCopied(false),
      succeeded ? 2500 : 2000
    );
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      className="shrink-0 inline-flex items-center gap-1.5 font-label-caps text-[11px] uppercase tracking-widest text-primary border border-outline-variant px-3 py-1.5 hover:border-primary transition-colors"
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="9" y="9" width="12" height="12" rx="1" />
        <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
      </svg>
      <span>{copied ? "Copied" : "Copy Script"}</span>
    </button>
  );
}
