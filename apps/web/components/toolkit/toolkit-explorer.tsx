"use client";

import { useEffect, useRef, useState } from "react";

const PILLS = [
  { key: "all", label: "All Archives" },
  { key: "scripts", label: "Conversation Scripts" },
  { key: "cases", label: "Real-life Cases" },
  { key: "frameworks", label: "Thinking Frameworks" },
  { key: "quotes", label: "Quotes & Insights" },
] as const;

type PillKey = (typeof PILLS)[number]["key"];

/**
 * Client filter bar for the Toolkit index: category pills toggle PART
 * section visibility, the search input toggles individual cards by their
 * rendered text (digest §03.C). Sections carry data-toolkit-section,
 * cards carry data-toolkit-card.
 */
export function ToolkitExplorer({ children }: { children: React.ReactNode }) {
  const [category, setCategory] = useState<PillKey>("all");
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // Category pill → section visibility + smooth scroll (digest C.2)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.querySelectorAll<HTMLElement>("[data-toolkit-section]").forEach((el) => {
      const key = el.dataset.toolkitSection;
      const show = category === "all" || key === category;
      el.style.display = show ? "" : "none";
    });
    if (category !== "all" && !firstRender.current) {
      const target = root.querySelector<HTMLElement>(`[data-toolkit-section="${category}"]`);
      target?.scrollIntoView({ behavior: "smooth" });
    }
    firstRender.current = false;
  }, [category]);

  // Live search → per-card text filter (digest C.3)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = query.trim().toLowerCase();
    root.querySelectorAll<HTMLElement>("[data-toolkit-card]").forEach((el) => {
      const hit = q.length === 0 || el.innerText.toLowerCase().includes(q);
      el.style.display = hit ? "" : "none";
    });
  }, [query]);

  return (
    <div ref={rootRef}>
      <div className="pt-6 border-t border-outline-variant/30 flex flex-col md:flex-row gap-6 md:items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <svg
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.8-3.8" />
          </svg>
          <input
            id="toolSearchInput"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search archival entries, scripts, matrices..."
            className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low/70 border border-outline-variant/60 rounded focus:border-primary focus:bg-surface-container-lowest placeholder:text-outline/80 outline-none font-body-sm text-body-sm"
          />
        </div>
        <div id="filterPillsContainer" className="flex items-center gap-1 overflow-x-auto">
          {PILLS.map((pill) => {
            const active = category === pill.key;
            return (
              <button
                key={pill.key}
                type="button"
                onClick={() => setCategory(pill.key)}
                data-category={pill.key}
                className={`px-4 py-2 rounded font-label-caps uppercase tracking-wider whitespace-nowrap transition-colors ${
                  active
                    ? "bg-primary text-on-primary shadow-sm"
                    : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low border border-transparent"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>
      {children}
    </div>
  );
}
