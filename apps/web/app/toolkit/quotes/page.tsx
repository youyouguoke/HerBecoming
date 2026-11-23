import type { Metadata } from "next";
import Link from "next/link";
import { QUOTES, INSIGHTS } from "@/lib/content";
import { CopyProvider } from "@/components/toolkit/copy-provider";
import { QuotesLibrary, type QuoteItem } from "@/components/toolkit/quotes-library";
import { SectionOpener } from "@/components/toolkit/section-opener";

export const metadata: Metadata = {
  title: "Quotes & Insights — The Archival Quote Library",
  description:
    "Every distilled line from the HerBecoming mentor archive, preserved with attribution — plus eight core viewpoints balanced with editorial perspective.",
  alternates: { canonical: "/toolkit/quotes" },
};

const QUOTE_ITEMS: QuoteItem[] = QUOTES.map((q) => ({
  slug: q.slug,
  title: q.title,
  text: q.text,
  attribution: q.attribution,
  category: q.category,
  topic: q.topic,
}));

export default function QuotesPage() {
  return (
    <main className="w-full bg-surface pt-20">
      <CopyProvider>
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          {/* Masthead */}
          <div className="w-full relative overflow-hidden pt-12 pb-10 border-b border-outline-variant/30">
            <div
              className="absolute -top-36 left-1/2 -translate-x-1/2 w-[800px] h-[340px] bg-primary-fixed/15 rounded-full blur-3xl pointer-events-none -z-10"
              aria-hidden="true"
            />
            <div className="flex justify-between border-b border-outline-variant/40 pb-4 mb-10 font-label-caps text-label-caps uppercase tracking-[0.2em]">
              <div className="flex items-center gap-6 text-outline">
                <span className="text-primary">Folio IV.V</span>
                <span className="hidden sm:inline">Practical Archival Repository</span>
                <span className="hidden md:inline-block">Distilled Lines &amp; Preserved Viewpoints</span>
              </div>
              <div className="flex items-center gap-2 text-outline shrink-0">
                <span>Vol. II</span>
                <span className="w-1.5 h-1.5 rounded-full bg-secondary/80" aria-hidden="true" />
                <span>{QUOTES.length} Distilled Lines</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8">
              <div className="lg:col-span-8">
                <span className="inline-block text-[10px] tracking-[0.25em] uppercase text-primary bg-primary-fixed/30 border border-primary/20 px-3 py-1 rounded-sm">
                  Curated Knowledge Library
                </span>
                <h1 className="font-headline-lg text-[44px] md:text-[54px] md:leading-[62px] tracking-tight text-on-surface pt-6 pb-4">
                  The Archival Quote Library
                </h1>
                <p className="font-editorial-quote text-[22px] md:text-[24px] italic text-on-surface-variant">
                  Compressed wisdom, preserved with its attribution.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <div className="border border-outline-variant/60 bg-surface-container-lowest p-5 text-left">
                  <div className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-primary pb-2">
                    How To Read These
                  </div>
                  <p className="text-[13px] leading-relaxed text-on-surface-variant">
                    Every line below is the mentor archive's viewpoint, preserved
                    verbatim and attributed — not HerBecoming's endorsement. Stark
                    claims (for example, that relationships are at bottom an
                    exchange) are presented as one lens, never a universal law;
                    where a claim is contested or risky, the entry's editorial
                    note says so. Four questions apply to every line: What is the
                    original view? When does it apply? Where does it break? What
                    is the healthier practice?
                  </p>
                </div>
              </div>
            </div>

            <QuotesLibrary quotes={QUOTE_ITEMS} />
          </div>

          {/* Insights */}
          <section className="w-full py-16 bg-surface-container-low/40">
            <SectionOpener
              part="ADDENDUM"
              eyebrow="Viewpoints With Perspective"
              title="Insights"
              description="Eight core viewpoints from the archive — each preserved as the mentor stated it, each balanced with the editorial perspective it needs."
              aside={`${INSIGHTS.length} Preserved Viewpoints`}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10">
              {INSIGHTS.map((ins) => (
                <article
                  key={ins.slug}
                  className="border border-outline-variant/60 bg-surface-container-lowest p-7 md:p-8 hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center justify-between pb-4">
                    <span className="font-label-caps text-label-caps uppercase tracking-wider text-primary">
                      {ins.category}
                    </span>
                    <span className="text-[11px] text-outline">{ins.sourceNote}</span>
                  </div>
                  <h3 className="font-headline-sm text-[20px] text-on-surface pb-3">
                    <Link href={`/insights/${ins.slug}`} className="hover:text-primary transition-colors">
                      {ins.title}
                    </Link>
                  </h3>
                  <p className="text-body-sm font-body-sm text-on-surface leading-relaxed pb-3">
                    {ins.statement.length > 220 ? `${ins.statement.slice(0, 220)}…` : ins.statement}
                  </p>
                  <p className="text-[12px] text-on-surface-variant italic leading-relaxed pb-5">
                    {ins.perspective.length > 180 ? `${ins.perspective.slice(0, 180)}…` : ins.perspective}
                  </p>
                  <Link
                    href={`/insights/${ins.slug}`}
                    className="font-label-caps text-label-caps uppercase tracking-wider text-primary hover:underline underline-offset-4"
                  >
                    Read Perspective
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </div>
      </CopyProvider>
    </main>
  );
}
