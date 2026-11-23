"use client";

import { useState } from "react";
import { DispatchCard, categoryLabel, categoryTone } from "@/components/content/DispatchCard";
import type { Article } from "@/lib/content/types";

const TABS = [
  { key: "all", label: "All Essays" },
  { key: "growth", label: "Growth" },
  { key: "relationships", label: "Relationships" },
  { key: "career", label: "Career" },
] as const;

/** Fresh Perspectives grid with category filter (Spec §5.1 filter behaviour). */
export function PerspectiveGrid({ articles }: { articles: Article[] }) {
  const [tab, setTab] = useState<string>("all");
  const shown = tab === "all" ? articles : articles.filter((a) => a.category === tab);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-6 text-[11px] tracking-[0.18em] uppercase mb-14">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            aria-pressed={tab === t.key}
            className={
              tab === t.key
                ? "text-on-surface font-medium border-b border-on-surface pb-0.5"
                : "text-on-surface-variant hover:text-on-surface pb-0.5 border-b border-transparent"
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
        {shown.map((a) => (
          <DispatchCard key={a.slug} article={a} />
        ))}
      </div>
    </div>
  );
}

export { categoryLabel, categoryTone };
