"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

interface CopyContextValue {
  copy: (text: string) => void;
}

const CopyContext = createContext<CopyContextValue>({ copy: () => {} });

export function useCopy() {
  return useContext(CopyContext);
}

export function CopyProvider({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = useCallback((text: string) => {
    const stripped = text.replace(/["'“”‘’]/g, "");
    const write = navigator.clipboard
      ? navigator.clipboard.writeText(stripped)
      : Promise.reject(new Error("clipboard unavailable"));
    write.catch(() => {
      const ta = document.createElement("textarea");
      ta.value = stripped;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    });
    if (timer.current) clearTimeout(timer.current);
    setVisible(true);
    timer.current = setTimeout(() => setVisible(false), 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return (
    <CopyContext.Provider value={{ copy }}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-8 right-8 z-50 flex items-center gap-2.5 bg-inverse-surface text-inverse-on-surface px-5 py-3 rounded shadow-lg border border-outline/30 transition-all duration-300 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"
        }`}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c4ecd4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <span className="font-label-ui text-label-ui">Copied to clipboard</span>
      </div>
    </CopyContext.Provider>
  );
}

export function CopyButton({
  text,
  label = "Copy Blueprint",
  copiedLabel = "Copied",
  className = "",
}: {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}) {
  const { copy } = useCopy();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        copy(text);
        setCopied(true);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 2200);
      }}
      className={`inline-flex items-center gap-1.5 font-label-ui text-label-ui tracking-wide uppercase transition-colors ${
        copied ? "text-tertiary" : "text-primary hover:text-on-surface"
      } ${className}`}
    >
      {copied ? (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      ) : (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="9" y="9" width="11" height="11" rx="1.5" />
          <path d="M5 15V5a1.5 1.5 0 0 1 1.5-1.5H15" />
        </svg>
      )}
      {copied ? copiedLabel : label}
    </button>
  );
}
