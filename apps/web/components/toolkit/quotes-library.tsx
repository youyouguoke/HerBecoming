"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useCopy } from "./copy-provider";

export interface QuoteItem {
  slug: string;
  title: string;
  text: string;
  attribution: string;
  category: string;
  topic: string;
}

const CATEGORY_LABELS: Record<string, string> = {
  growth: "Growth",
  relationships: "Relationships",
  career: "Career",
};

export function QuotesLibrary({ quotes }: { quotes: QuoteItem[] }) {
  const { copy } = useCopy();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(
    () => Array.from(new Set(quotes.map((q) => q.category))),
    [quotes]
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = query.trim().toLowerCase();
    root.querySelectorAll<HTMLElement>("[data-quote-card]").forEach((el) => {
      const hit = q.length === 0 || el.innerText.toLowerCase().includes(q);
      el.style.display = hit ? "" : "none";
    });
  }, [query]);

  return (
    <div ref={rootRef}>
      {/* filter row */}
      <div className="pt-6 border-t border-outline-variant/30 flex flex-col md:flex-row gap-6 md:items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <svg
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline"
            width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.8-3.8" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search quotes, lines, themes..."
            className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low/70 border border-outline-variant/60 rounded focus:border-primary focus:bg-surface-container-lowest placeholder:text-outline/80 outline-none font-body-sm text-body-sm"
          />
        </div>
        <div className="flex items-center gap-1 overflow-x-auto">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`px-4 py-2 rounded font-label-caps uppercase tracking-wider whitespace-nowrap transition-colors ${
              category === "all"
                ? "bg-primary text-on-primary shadow-sm"
                : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low border border-transparent"
            }`}
          >
            All Quotes
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded font-label-caps uppercase tracking-wider whitespace-nowrap transition-colors ${
                category === cat
                  ? "bg-primary text-on-primary shadow-sm"
                  : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low border border-transparent"
              }`}
            >
              {CATEGORY_LABELS[cat] ?? cat}
            </button>
          ))}
        </div>
      </div>

      {/* quote cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-10">
        {quotes.map((q) => (
          <article
            key={q.slug}
            data-quote-card
            data-quote-category={q.category}
            style={{ display: category === "all" || q.category === category ? "" : "none" }}
            className="border border-outline-variant/60 bg-surface-container-lowest p-7 flex flex-col hover:border-primary/50 transition-colors"
          >
            <span className="font-label-caps text-label-caps uppercase tracking-wider text-outline pb-4">
              {CATEGORY_LABELS[q.category] ?? q.category} — {q.topic.replace(/-/g, " ")}
            </span>
            <blockquote className="font-editorial-quote italic text-[21px] leading-[32px] text-on-surface pb-3 flex-1">
              “{q.text}”
            </blockquote>
            <p className="text-[12px] text-outline pb-5">{q.attribution}</p>
            <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between">
              <button
                type="button"
                onClick={() => copy(q.text)}
                className="inline-flex items-center gap-1.5 font-label-ui text-label-ui tracking-wide uppercase text-primary hover:text-on-surface transition-colors"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="11" height="11" rx="1.5" />
                  <path d="M5 15V5a1.5 1.5 0 0 1 1.5-1.5H15" />
                </svg>
                Copy
              </button>
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    copy(`${window.location.origin}/toolkit/quotes#${q.slug}`);
                  }
                }}
                className="inline-flex items-center gap-1.5 font-label-ui text-label-ui tracking-wide uppercase text-primary hover:text-on-surface transition-colors"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
                Share
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
