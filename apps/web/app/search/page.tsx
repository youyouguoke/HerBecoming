import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { searchContent, ARTICLES, SCRIPTS, CASES, METHODS, QUOTES, INSIGHTS, CATEGORIES } from "@/lib/content";
import { cover } from "@/lib/content/images";
import { SearchBox, QuickChips } from "@/components/search/SearchBox";
import { categoryTone, topicLabel } from "@/components/content/DispatchCard";

export const metadata: Metadata = {
  title: "Search the Archive",
  description:
    "Search articles, conversation scripts, real-life cases, thinking frameworks, quotes and insights across the HerBecoming archive.",
  robots: { index: false },
};

const TYPE_FILTERS = [
  { key: "all", label: "All Content" },
  { key: "article", label: "Articles" },
  { key: "script", label: "Scripts" },
  { key: "case", label: "Cases" },
  { key: "method", label: "Frameworks" },
  { key: "quote", label: "Quotes" },
  { key: "insight", label: "Insights" },
] as const;

const HIT_TYPE_LABEL: Record<string, string> = {
  article: "Article",
  script: "Script",
  case: "Case Study",
  method: "Framework",
  quote: "Quote",
  insight: "Insight",
};

function countFor(key: string): number {
  switch (key) {
    case "article": return ARTICLES.length;
    case "script": return SCRIPTS.length;
    case "case": return CASES.length;
    case "method": return METHODS.length;
    case "quote": return QUOTES.length;
    case "insight": return INSIGHTS.length;
    default: return ARTICLES.length + SCRIPTS.length + CASES.length + METHODS.length + QUOTES.length + INSIGHTS.length;
  }
}

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

async function Results({
  q,
  type,
  sort,
}: {
  q: string;
  type: string;
  sort: string;
}) {
  let hits = searchContent(q, type === "all" ? undefined : type);
  if (sort === "latest") {
    hits = [...hits].sort((a, b) => {
      const da = a.type === "article" ? (ARTICLES.find((x) => x.slug === a.slug)?.publishedAt ?? "") : "";
      const db = b.type === "article" ? (ARTICLES.find((x) => x.slug === b.slug)?.publishedAt ?? "") : "";
      return db.localeCompare(da);
    });
  }

  if (hits.length === 0) {
    return (
      <div className="w-full bg-surface-container py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 text-center">
          <h3 className="font-headline-md text-headline-md text-on-surface mb-3">
            Looking for Something Specific?
          </h3>
          <p className="font-editorial italic text-on-surface-variant mb-12">
            If your exact search produces zero findings, the archive is arranged under three
            cornerstone pillars of self-determination.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {CATEGORIES.filter((c) => c.key !== "toolkit").map((c, i) => (
              <Link
                key={c.key}
                href={c.href}
                className="p-8 rounded-xl bg-surface-container-lowest border border-outline-variant hover:border-primary/50 transition-colors"
              >
                <span className={`text-[10px] tracking-[0.2em] uppercase font-semibold ${i === 0 ? "text-primary" : i === 1 ? "text-secondary" : "text-tertiary"}`}>
                  Pillar {["I", "II", "III"][i]}
                </span>
                <h4 className="font-headline-sm text-headline-sm text-on-surface mt-2 mb-3">{c.label}</h4>
                <p className="text-[14px] text-on-surface-variant leading-relaxed mb-4">{c.description}</p>
                <span className="text-[11px] tracking-[0.16em] uppercase text-primary">Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-16">
      <div className="lg:grid lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-baseline justify-between border-b border-outline-variant pb-5">
            <h2 className="font-headline-md text-headline-md text-on-surface">
              {hits.length} result{hits.length === 1 ? "" : "s"} for “{q}”
            </h2>
            <span className="text-[12px] text-on-surface-variant">
              Displaying 1–{Math.min(hits.length, 40)} of {hits.length} matches
            </span>
          </div>

          {hits.map((h) => {
            const article = h.type === "article" ? ARTICLES.find((a) => a.slug === h.slug) : undefined;
            const script = h.type === "script" ? SCRIPTS.find((s) => s.slug === h.slug) : undefined;
            const tint =
              h.type === "script"
                ? "bg-surface-container-high/60"
                : h.type === "method"
                  ? "bg-surface-container"
                  : "bg-surface-container-lowest";
            return (
              <article key={`${h.type}-${h.slug}`} className={`p-8 rounded-xl border border-outline-variant ${tint}`}>
                <div className="flex items-center gap-3 text-[11px] tracking-[0.16em] uppercase mb-3">
                  <span
                    className={`px-2.5 py-1 rounded ${
                      h.type === "script"
                        ? "bg-secondary-container text-on-secondary-container"
                        : h.type === "method"
                          ? "bg-tertiary-fixed text-on-tertiary-fixed"
                          : "bg-surface border border-outline-variant text-primary"
                    }`}
                  >
                    {HIT_TYPE_LABEL[h.type]}
                  </span>
                  <span className={categoryTone(h.category)}>{h.category}</span>
                  {h.readingTime && <span className="text-on-surface-variant">• {h.readingTime} min</span>}
                </div>
                <div className={article ? "md:flex md:gap-8 md:items-start" : ""}>
                  {article && (
                    <div className="relative md:w-5/12 aspect-[4/3] mb-5 md:mb-0 overflow-hidden bg-surface-container">
                      <Image
                        src={cover(article.cover).src}
                        alt={cover(article.cover).alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="font-headline-sm text-[22px] leading-snug text-on-surface mb-3">
                      <Link href={h.href} className="hover:text-primary transition-colors">
                        {h.title}
                      </Link>
                    </h3>
                    {script && script.expressions.length > 0 && (
                      <blockquote className="p-5 rounded-lg bg-surface-container-lowest italic border-l-2 border-primary/40 my-4 text-[17px] leading-relaxed">
                        “{script.expressions[0].text}”
                      </blockquote>
                    )}
                    <p className="text-[15px] text-on-surface-variant leading-relaxed line-clamp-3">
                      {h.summary}
                    </p>
                    <div className="mt-4 flex items-center gap-5 text-[12px] uppercase tracking-wider">
                      <Link href={h.href} className="text-primary border-b border-primary/40 pb-0.5 hover:border-primary transition-colors">
                        {h.type === "script" ? "Open Script" : h.type === "case" ? "Study Breakdown" : h.type === "method" ? "Open Framework" : h.type === "quote" || h.type === "insight" ? "Read" : "Read Essay"} →
                      </Link>
                      {article && (
                        <span className="text-on-surface-variant normal-case tracking-normal">
                          {fmt(article.publishedAt)} · {topicLabel(article.topic)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-10 mt-12 lg:mt-0">
          <div className="p-6 rounded-xl bg-primary text-white">
            <h3 className="font-headline-sm text-headline-sm mb-2">Can’t articulate the query?</h3>
            <p className="text-[14px] leading-relaxed text-white/85 mb-5">
              Describe your current knot in ordinary sentences. A Mentor will help you think it
              through, grounded in the platform’s knowledge.
            </p>
            <Link
              href="/mentor"
              className="inline-block px-5 py-2.5 rounded bg-surface text-primary font-label-ui hover:bg-white transition-colors"
            >
              Consult A Mentor
            </Link>
          </div>
          <div className="p-6 rounded-xl bg-surface-container-lowest border border-outline-variant">
            <h4 className="font-label-caps text-label-caps uppercase text-primary tracking-widest mb-4">
              Browse by Pillar
            </h4>
            <ul className="space-y-3">
              {CATEGORIES.map((c) => (
                <li key={c.key}>
                  <Link href={c.href} className="text-[14px] text-on-surface-variant hover:text-primary transition-colors">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string; type?: string; sort?: string };
}) {
  const q = (searchParams.q ?? "").trim();
  const type = searchParams.type ?? "all";
  const sort = searchParams.sort ?? "relevance";

  const filterHref = (key: string) =>
    `/search?${new URLSearchParams({ q, ...(key !== "all" ? { type: key } : {}) }).toString()}`;

  return (
    <main className="w-full pt-20">
      {/* Hero */}
      <div className="relative w-full overflow-hidden bg-surface pb-16">
        <div className="absolute -top-24 left-1/4 w-[600px] h-[300px] bg-primary-fixed/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute -top-10 right-1/4 w-[400px] h-[220px] bg-secondary-fixed/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-3xl mx-auto text-center pt-12 md:pt-20 px-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high text-[11px] tracking-[0.16em] uppercase text-on-surface-variant mb-6">
            ✦ Archival Index & Inquiry
          </span>
          <h1 className="font-headline-lg md:font-display-hero md:text-display-hero tracking-tight text-on-surface mb-4">
            What Would You Like to Explore?
          </h1>
          <p className="font-editorial italic text-xl text-on-surface-variant">
            Find ideas, perspectives, and practical resources across the HerBecoming archive.
          </p>
          <Suspense fallback={null}>
            <SearchBox initialQuery={q} />
          </Suspense>
          <QuickChips chips={["Boundaries", "Self-worth", "Wealth mindset", "Saying no", "Emotional stability"]} />
        </div>
      </div>

      {/* Filter bar */}
      {q && (
        <div className="w-full bg-surface-container-low py-6">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex flex-wrap items-center gap-3">
            {TYPE_FILTERS.map((f) => {
              const active = type === f.key;
              return (
                <Link
                  key={f.key}
                  href={filterHref(f.key)}
                  className={`px-4 py-2 rounded-lg text-[12px] tracking-wider uppercase ${
                    active
                      ? "bg-primary text-white"
                      : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
                  }`}
                >
                  {f.label} ({countFor(f.key)})
                </Link>
              );
            })}
            <div className="ml-auto flex items-center gap-3 text-[12px] uppercase tracking-wider">
              <span className="text-on-surface-variant">Organize by</span>
              <Link
                href={filterHref(type)}
                className={sort !== "latest" ? "text-primary font-medium border-b border-primary pb-0.5" : "text-on-surface-variant hover:text-primary pb-0.5"}
              >
                Relevance
              </Link>
              <Link
                href={`/search?${new URLSearchParams({ q, ...(type !== "all" ? { type } : {}), sort: "latest" }).toString()}`}
                className={sort === "latest" ? "text-primary font-medium border-b border-primary pb-0.5" : "text-on-surface-variant hover:text-primary pb-0.5"}
              >
                Latest
              </Link>
            </div>
          </div>
        </div>
      )}

      {q ? (
        <Results q={q} type={type} sort={sort} />
      ) : (
        <div className="max-w-3xl mx-auto text-center py-20 px-6">
          <p className="font-editorial italic text-xl text-on-surface-variant">
            Type a question above — the archive answers from real essays, scripts, cases and
            frameworks.
          </p>
        </div>
      )}
    </main>
  );
}
