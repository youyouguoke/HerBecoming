"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ARTICLES } from "@/lib/content";
import { cover } from "@/lib/content/images";
import { categoryTone, categoryLabel } from "@/components/content/DispatchCard";

interface Entry {
  slug: string;
  at: string;
}

function read(key: string): Entry[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr)
      ? arr.map((e: { slug: string; savedAt?: string; viewedAt?: string }) => ({
          slug: e.slug,
          at: e.savedAt ?? e.viewedAt ?? "",
        }))
      : [];
  } catch {
    return [];
  }
}

function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="py-16 text-center border border-dashed border-outline-variant rounded-lg px-6">
      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">{title}</h3>
      <p className="font-editorial italic text-on-surface-variant">{body}</p>
    </div>
  );
}

function ArticleRow({ slug, at, onRemove }: { slug: string; at: string; onRemove?: () => void }) {
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return null;
  const img = cover(a.cover);
  return (
    <div className="flex gap-5 py-5 border-b border-outline-variant group">
      <Link href={`/articles/${a.slug}`} className="relative w-32 sm:w-40 aspect-[16/10] shrink-0 overflow-hidden bg-surface-container">
        <Image src={img.src} alt={img.alt} fill sizes="160px" className="object-cover" />
      </Link>
      <div className="flex-1 min-w-0">
        <div className={`text-[10px] uppercase tracking-[0.18em] mb-1.5 ${categoryTone(a.category)}`}>
          {categoryLabel(a.category)}
        </div>
        <Link
          href={`/articles/${a.slug}`}
          className="font-headline-sm text-[19px] leading-snug text-on-surface hover:text-primary transition-colors"
        >
          {a.title}
        </Link>
        <div className="mt-2 flex items-center gap-4 text-[12px] text-on-surface-variant">
          <span>{a.readingTime} min read</span>
          {at && <span>· {new Date(at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>}
          {onRemove && (
            <button onClick={onRemove} className="text-outline hover:text-primary transition-colors underline underline-offset-2">
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Saved articles + reading history, stored locally in the browser (V1 light). */
export function MyGrowthLists() {
  const [bookmarks, setBookmarks] = useState<Entry[] | null>(null);
  const [history, setHistory] = useState<Entry[] | null>(null);

  useEffect(() => {
    setBookmarks(read("hb_bookmarks"));
    setHistory(read("hb_history"));
  }, []);

  function removeBookmark(slug: string) {
    const next = (bookmarks ?? []).filter((b) => b.slug !== slug);
    setBookmarks(next);
    localStorage.setItem("hb_bookmarks", JSON.stringify(next.map((b) => ({ slug: b.slug, savedAt: b.at }))));
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
      <section aria-label="Saved articles">
        <div className="flex items-baseline justify-between pb-4 mb-2 border-b border-outline-variant">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Saved Articles</h2>
          <span className="text-[11px] uppercase tracking-widest text-on-surface-variant">
            {(bookmarks ?? []).length} saved
          </span>
        </div>
        {bookmarks === null ? null : bookmarks.length === 0 ? (
          <EmptyState
            title="Your reading list starts here."
            body="Save articles and ideas you'd like to revisit."
          />
        ) : (
          bookmarks.map((b) => (
            <ArticleRow key={b.slug} slug={b.slug} at={b.at} onRemove={() => removeBookmark(b.slug)} />
          ))
        )}
      </section>

      <section aria-label="Reading history">
        <div className="flex items-baseline justify-between pb-4 mb-2 border-b border-outline-variant">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Reading History</h2>
          <span className="text-[11px] uppercase tracking-widest text-on-surface-variant">
            {(history ?? []).length} visited
          </span>
        </div>
        {history === null ? null : history.length === 0 ? (
          <EmptyState
            title="Nothing here yet."
            body="Articles you open will appear here, on this device."
          />
        ) : (
          history.slice(0, 20).map((h) => <ArticleRow key={h.slug} slug={h.slug} at={h.at} />)
        )}
      </section>
    </div>
  );
}
