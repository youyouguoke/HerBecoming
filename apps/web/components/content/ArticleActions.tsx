"use client";

import { useCallback, useEffect, useState } from "react";

const BOOKMARKS_KEY = "hb_bookmarks";
const HISTORY_KEY = "hb_history";
const MAX_ENTRIES = 100;

interface BookmarkEntry {
  slug: string;
  savedAt: string;
}

interface HistoryEntry {
  slug: string;
  viewedAt: string;
}

function readJson<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeJson(key: string, value: unknown[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full / private mode — non-fatal */
  }
}

/** Record this article in the shared reading history (newest first, deduped, capped at 100). */
function recordHistory(slug: string) {
  const rest = readJson<HistoryEntry>(HISTORY_KEY).filter((e) => e.slug !== slug);
  writeJson(HISTORY_KEY, [{ slug, viewedAt: new Date().toISOString() }, ...rest].slice(0, MAX_ENTRIES));
}

function BookmarkIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
      <path d="m16 6-4-4-4 4" />
      <path d="M12 2v14" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

/**
 * Meta-row tool group for the article header: Save (localStorage bookmark with
 * instant feedback), Share (navigator.share with clipboard fallback), Copy Link
 * (2s Copied feedback). Also records the shared reading history on mount per
 * the hb_history contract. No Listen button — there is no audio for articles.
 */
export function ArticleActions({ slug, title }: { slug: string; title: string }) {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  // Hydrate bookmark state + record reading history on mount.
  useEffect(() => {
    setSaved(readJson<BookmarkEntry>(BOOKMARKS_KEY).some((e) => e.slug === slug));
    recordHistory(slug);
  }, [slug]);

  const toggleSave = useCallback(() => {
    setSaved((prev) => {
      const next = !prev;
      const entries = readJson<BookmarkEntry>(BOOKMARKS_KEY);
      if (next) {
        const rest = entries.filter((e) => e.slug !== slug);
        writeJson(BOOKMARKS_KEY, [{ slug, savedAt: new Date().toISOString() }, ...rest].slice(0, MAX_ENTRIES));
      } else {
        writeJson(BOOKMARKS_KEY, entries.filter((e) => e.slug !== slug));
      }
      return next;
    });
  }, [slug]);

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      /* clipboard denied — still show transient feedback per digest behavior */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }, []);

  const share = useCallback(async () => {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        /* fall through to clipboard */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      /* noop */
    }
  }, [title]);

  const base =
    "flex items-center gap-1.5 text-[13px] text-on-surface-variant hover:text-primary transition-colors";
  const separator = <span className="text-outline-variant" aria-hidden="true">|</span>;

  return (
    <div className="flex items-center gap-5 text-on-surface-variant">
      <button
        type="button"
        onClick={toggleSave}
        aria-pressed={saved}
        className={`${base} ${saved ? "text-primary" : ""}`}
      >
        <BookmarkIcon filled={saved} />
        <span>{saved ? "Saved" : "Save"}</span>
      </button>
      {separator}
      <button type="button" onClick={share} className={base}>
        <ShareIcon />
        <span>Share</span>
      </button>
      {separator}
      <button type="button" onClick={copyLink} className={`${base} ${copied ? "text-primary" : ""}`}>
        <LinkIcon />
        <span>{copied ? "Copied" : "Copy Link"}</span>
      </button>
    </div>
  );
}
