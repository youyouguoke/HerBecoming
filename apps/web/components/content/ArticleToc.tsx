"use client";

import { useEffect, useState } from "react";

export interface TocItem {
  id: string;
  label: string;
}

function ClockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

/**
 * Sticky table of contents (lg and up). Highlights the section currently in
 * view via IntersectionObserver with the digest's rootMargin. The "Estimated
 * Reading" row uses the article's real readingTime.
 */
export function ArticleToc({ items, readingTime }: { items: TocItem[]; readingTime: number }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );
    for (const { id } of items) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="hidden lg:block lg:col-span-4">
      <div className="sticky top-28 space-y-10 pl-6 border-l border-outline-variant">
        <div>
          <div className="flex justify-between items-baseline pb-3 border-b border-outline-variant">
            <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface">
              Contents
            </span>
            <span className="text-[10px] text-on-surface-variant">{items.length} sections</span>
          </div>
          <nav aria-label="Article contents">
            {items.map(({ id, label }) => {
              const active = id === activeId;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`block py-1 border-l pl-3 -ml-px text-[13px] transition-colors ${
                    active
                      ? "text-primary font-medium border-primary"
                      : "text-on-surface-variant border-transparent hover:text-on-surface"
                  }`}
                >
                  {label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="pt-5 border-t border-outline-variant">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-on-surface-variant">
            <ClockIcon />
            <span>Estimated Reading</span>
          </div>
          <p className="mt-2 text-[13px] text-on-surface">{readingTime} mins remaining</p>
        </div>
      </div>
    </aside>
  );
}
