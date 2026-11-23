"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

/** Search hero input — submits via URL query so results are SSR + shareable. */
export function SearchBox({ initialQuery }: { initialQuery: string }) {
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(initialQuery);

  useEffect(() => {
    setQ(params.get("q") ?? "");
  }, [params]);

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    const query = q.trim();
    router.push(query ? `/search?q=${encodeURIComponent(query)}` : "/search");
  }

  return (
    <form onSubmit={submit} className="pt-6 max-w-2xl mx-auto">
      <div className="relative flex items-center shadow-veil rounded-xl bg-surface-container-lowest border border-outline-variant focus-within:border-primary transition-colors">
        <span className="pl-5 pr-2 text-on-surface-variant" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.8-3.8" />
          </svg>
        </span>
        <label htmlFor="search-input" className="sr-only">
          Search the archive
        </label>
        <input
          id="search-input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          type="search"
          placeholder="Search topics, questions, or ideas..."
          className="w-full py-4 pr-12 bg-transparent font-body-reading text-[19px] text-on-surface placeholder:text-outline focus:outline-none"
        />
        {q && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQ("");
              router.push("/search");
            }}
            className="absolute right-4 text-on-surface-variant hover:text-primary transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        )}
      </div>
      <div className="pt-3 flex items-center justify-between text-[12px] text-on-surface-variant">
        <span>
          Press <kbd className="px-1.5 py-0.5 rounded bg-surface-container-high text-[10px]">Enter</kbd> to query the archive
        </span>
        <span className="text-primary">Real content, no filler</span>
      </div>
    </form>
  );
}

/** Quick inquiry chips that navigate to a pre-filled search. */
export function QuickChips({ chips }: { chips: string[] }) {
  const router = useRouter();
  return (
    <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
      <span className="text-[12px] text-on-surface-variant mr-1">Inquire:</span>
      {chips.map((c) => (
        <button
          key={c}
          onClick={() => router.push(`/search?q=${encodeURIComponent(c)}`)}
          className="px-3.5 py-1.5 rounded-lg font-label-ui bg-surface-container-high text-on-surface-variant hover:bg-primary hover:text-white transition-colors"
        >
          {c}
        </button>
      ))}
    </div>
  );
}
