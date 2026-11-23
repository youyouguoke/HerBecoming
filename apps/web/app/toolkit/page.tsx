import type { Metadata } from "next";
import Link from "next/link";
import { SCRIPTS, CASES, METHODS, QUOTES, INSIGHTS } from "@/lib/content";
import { cover } from "@/lib/content/images";
import { CopyProvider, CopyButton } from "@/components/toolkit/copy-provider";
import { ToolkitExplorer } from "@/components/toolkit/toolkit-explorer";
import { SectionOpener, SCRIPT_CATEGORY_COLORS, FRAMEWORK_COLOR_CYCLE } from "@/components/toolkit/section-opener";

export const metadata: Metadata = {
  title: "Toolkit — Practical Tools for Real Life",
  description:
    "HerBecoming's curated knowledge library: conversation scripts, deconstructed real-life cases, thinking frameworks, and distilled quotes — formulated for the deliberate life.",
  alternates: { canonical: "/toolkit" },
};

const ART_KEYS = [
  "art-self-awareness",
  "art-boundaries",
  "art-wealth-mindset",
  "art-emotional-wellbeing",
  "art-career-growth",
  "art-relationship-basics",
] as const;

const TOTAL_IMPLEMENTS = SCRIPTS.length + CASES.length + METHODS.length + QUOTES.length;
const FEATURED = METHODS[0];

function ArrowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function ToolkitPage() {
  return (
    <main className="w-full bg-surface pt-20">
      <CopyProvider>
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          {/* ————————————— 0. Archival Masthead ————————————— */}
          <div className="w-full relative overflow-hidden pt-12 pb-10 border-b border-outline-variant/30">
            <div
              className="absolute -top-36 left-1/2 -translate-x-1/2 w-[800px] h-[340px] bg-primary-fixed/15 rounded-full blur-3xl pointer-events-none -z-10"
              aria-hidden="true"
            />
            <div className="flex justify-between border-b border-outline-variant/40 pb-4 mb-10 font-label-caps text-label-caps uppercase tracking-[0.2em]">
              <div className="flex items-center gap-6 text-outline">
                <span className="text-primary">Folio IV</span>
                <span className="hidden sm:inline">Practical Archival Repository</span>
                <span className="hidden md:inline-block">Applied Methodology &amp; Field Implements</span>
              </div>
              <div className="flex items-center gap-2 text-outline shrink-0">
                <span>Vol. II</span>
                <span className="w-1.5 h-1.5 rounded-full bg-secondary/80" aria-hidden="true" />
                <span>{TOTAL_IMPLEMENTS} Preserved Implements</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8">
              <div className="lg:col-span-8">
                <span className="inline-block text-[10px] tracking-[0.25em] uppercase text-primary bg-primary-fixed/30 border border-primary/20 px-3 py-1 rounded-sm">
                  Curated Knowledge Library
                </span>
                <h1 className="font-headline-lg text-[44px] md:text-[54px] md:leading-[62px] tracking-tight text-on-surface pt-6 pb-4">
                  Practical Tools for Real Life
                </h1>
                <p className="font-editorial-quote text-[22px] md:text-[24px] italic text-on-surface-variant">
                  Turn thoughtful ideas into meaningful actions.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <div className="border border-outline-variant/60 bg-surface-container-lowest p-5 text-left">
                  <div className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-primary pb-2">
                    The Four-Question Standard
                  </div>
                  <p className="text-[13px] leading-relaxed text-on-surface-variant">
                    Every script, case, and framework here is published with four
                    labeled parts: the archive's original view, when it applies,
                    its limits and risks, and a healthier practice. Source
                    material that cannot carry all four is declined — read the
                    Editorial Reading block on any entry before using it.
                  </p>
                </div>
              </div>
            </div>

            <ToolkitExplorer>
              {/* ————————————— 1. Featured Framework ————————————— */}
              <section className="w-full py-14" data-toolkit-section="frameworks">
                <div className="border border-outline-variant/60 bg-surface-container-low/60 rounded-sm p-8 md:p-14 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-center">
                    <div className="lg:col-span-7">
                      <div className="flex items-center gap-3 font-label-caps text-label-caps uppercase tracking-[0.2em] text-primary pb-5">
                        <span className="border-b border-primary/40 pb-0.5">Archival Folio Specimen</span>
                        <span className="text-outline">Framework No. 01</span>
                      </div>
                      <h2 className="font-headline-md text-[34px] md:text-[42px] md:leading-[48px] text-on-surface pb-5">
                        {FEATURED.title}
                      </h2>
                      <p className="font-body-reading text-[17px] md:text-[18px] font-light leading-[30px] max-w-xl text-on-surface-variant pb-8">
                        {FEATURED.summary}
                      </p>
                      <div className="flex flex-wrap items-center gap-6">
                        <Link
                          href={`/toolkit/methods/${FEATURED.slug}`}
                          className="inline-flex items-center gap-2.5 bg-primary text-on-primary font-label-ui px-6 py-3 rounded hover:bg-on-surface tracking-wide transition-colors"
                        >
                          Unfold Archival Spread
                          <span className="text-[16px]">
                            <ArrowIcon />
                          </span>
                        </Link>
                        <span className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-outline">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#B1814F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M6 2h12M6 22h12M8 2c0 6 8 6 8 10s-8 4-8 10M16 2c0 6-8 6-8 10s8 4 8 10" />
                          </svg>
                          {FEATURED.steps.length * 3} Min Structured Inquiry
                        </span>
                      </div>
                    </div>

                    {/* Specimen card: real steps of the featured method */}
                    <div className="lg:col-span-5">
                      <div className="bg-surface-container-lowest border border-outline-variant/70 p-7 md:p-9 shadow-sm rounded-sm">
                        <div className="flex items-baseline justify-between border-b border-outline-variant/40 pb-3 mb-5">
                          <div>
                            <div className="text-[10px] text-primary tracking-[0.2em] uppercase font-label-caps">
                              Diagnostic Schema
                            </div>
                            <div className="font-headline-sm text-[17px] text-on-surface">
                              {FEATURED.framework}: {FEATURED.steps.length}-Step Sequence
                            </div>
                          </div>
                          <span className="font-editorial-quote italic text-outline text-sm">Fig. 1.2</span>
                        </div>
                        <ol className="space-y-3.5">
                          {FEATURED.steps.map((step, i) => (
                            <li
                              key={step.title}
                              className="flex items-start gap-3.5 p-3.5 bg-surface-container-low/60 border-l border-primary/40"
                            >
                              <span className="font-editorial-quote italic text-primary text-sm leading-none pt-0.5">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <div className="space-y-1">
                                <div className="text-sm font-medium text-on-surface">{step.title}</div>
                                <div className="text-[12px] leading-relaxed text-on-surface-variant">
                                  {step.detail.length > 140 ? `${step.detail.slice(0, 140)}…` : step.detail}
                                </div>
                              </div>
                            </li>
                          ))}
                        </ol>
                        <div className="border-t border-outline-variant/30 mt-5 pt-3 text-[12px] text-on-surface-variant leading-relaxed">
                          <span className="font-label-caps uppercase tracking-wider text-outline">Field example — </span>
                          {FEATURED.example.length > 180 ? `${FEATURED.example.slice(0, 180)}…` : FEATURED.example}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* ————————————— 2. PART I — Conversation Scripts ————————————— */}
              <section
                id="section-scripts"
                data-toolkit-section="scripts"
                className="w-full py-16 border-t border-outline-variant/40 bg-surface"
              >
                <SectionOpener
                  part="PART I"
                  eyebrow="Archival Dialogues"
                  title="Conversation Scripts"
                  description="Thoughtful formulations to assert boundaries, clarify ambiguity, and uphold dignity without emotional escalation."
                  aside={`${SCRIPTS.length} Preserved Verbatim Blueprints`}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10">
                  {SCRIPTS.map((script, i) => {
                    const tone = SCRIPT_CATEGORY_COLORS[script.scriptCategory] ?? SCRIPT_CATEGORY_COLORS["Expressing Needs"];
                    const first = script.expressions[0];
                    return (
                      <article
                        key={script.slug}
                        data-toolkit-card
                        className="border border-outline-variant/60 bg-surface-container-lowest p-7 md:p-8 flex flex-col justify-between space-y-6 hover:border-primary/50 transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3 mb-5">
                            <span className={`font-label-caps text-label-caps uppercase tracking-wider border px-2 py-0.5 ${tone.label}`}>
                              {script.scriptCategory}
                            </span>
                            <span className="font-label-caps text-label-caps uppercase tracking-wider text-outline">
                              Entry #{String(i + 1).padStart(2, "0")}
                            </span>
                          </div>
                          <h3 className="font-headline-sm text-[20px] text-on-surface pb-4">
                            <Link href={`/toolkit/scripts/${script.slug}`} className="hover:text-primary transition-colors">
                              {script.title}
                            </Link>
                          </h3>
                          {first && (
                            <blockquote className="border-l-2 border-primary/40 pl-4 py-1 italic font-editorial-quote text-[18px] leading-[28px] text-on-surface">
                              {first.text}
                            </blockquote>
                          )}
                          <p className="text-body-sm pt-2 font-body-sm text-on-surface-variant leading-relaxed">
                            {script.explanation.length > 220 ? `${script.explanation.slice(0, 220)}…` : script.explanation}
                          </p>
                        </div>
                        <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between gap-4">
                          <span className="font-label-caps text-label-caps uppercase tracking-wider text-outline">
                            {script.topic.replace(/-/g, " ")}
                          </span>
                          <CopyButton text={first?.text ?? script.title} />
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* ————————————— 3. PART II — Real-life Cases ————————————— */}
              <section
                id="section-cases"
                data-toolkit-section="cases"
                className="w-full py-16 border-t border-outline-variant/40 bg-surface-container-low/40"
              >
                <SectionOpener
                  part="PART II"
                  eyebrow="Field Studies & Dossiers"
                  title="Real-life Cases"
                  description="Nuanced, deconstructed situations examining the philosophical trade-offs, private negotiations, and outcomes behind complex life decisions."
                  aside="Complete Case Dossiers"
                  href="/toolkit/cases"
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
                  {CASES.slice(0, 6).map((c, i) => {
                    const art = cover(ART_KEYS[i % ART_KEYS.length]);
                    const tone = FRAMEWORK_COLOR_CYCLE[i % FRAMEWORK_COLOR_CYCLE.length];
                    return (
                      <article
                        key={c.slug}
                        data-toolkit-card
                        className="bg-surface-container-lowest border border-outline-variant/60 hover:border-primary/50 transition-colors flex flex-col"
                      >
                        <div className="h-52 overflow-hidden relative border-b border-outline-variant/40">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={art.src} alt={art.alt} className="w-full h-full object-cover" loading="lazy" />
                          <span className="absolute bottom-3 left-3 bg-surface/90 backdrop-blur px-2.5 py-1 text-[10px] uppercase font-label-caps tracking-wider border border-outline-variant/40 text-on-surface">
                            Dossier {String(i + 1).padStart(3, "0")} • {c.readingTime} Min Study
                          </span>
                        </div>
                        <div className="p-6 space-y-4 flex-1">
                          <span className={`inline-block font-label-caps text-label-caps uppercase tracking-wider ${tone.text}`}>
                            {c.category}
                          </span>
                          <h3 className="text-[21px] leading-snug font-headline-sm text-on-surface">
                            <Link href={`/toolkit/cases/${c.slug}`} className="hover:text-primary transition-colors">
                              {c.title}
                            </Link>
                          </h3>
                          <div className="bg-surface-container-low/60 p-4 border-l border-outline/40">
                            <div className="font-label-caps text-label-caps uppercase tracking-wider text-outline pb-1">
                              Decisional Architecture
                            </div>
                            <p className="text-[13px] leading-relaxed text-on-surface-variant">
                              {c.analysis.length > 180 ? `${c.analysis.slice(0, 180)}…` : c.analysis}
                            </p>
                          </div>
                        </div>
                        <div className="p-6 pt-0 mt-auto border-t border-outline-variant/30 flex items-center justify-between">
                          <span className="font-label-caps text-label-caps uppercase tracking-wider text-outline">
                            Protocol Record
                          </span>
                          <Link
                            href={`/toolkit/cases/${c.slug}`}
                            className="font-label-caps text-label-caps uppercase tracking-wider text-primary hover:underline underline-offset-4"
                          >
                            Read Dossier
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* ————————————— 4. PART III — Thinking Frameworks ————————————— */}
              <section
                id="section-frameworks"
                data-toolkit-section="frameworks"
                className="w-full py-16 border-t border-outline-variant/40 bg-surface"
              >
                <SectionOpener
                  part="PART III"
                  eyebrow="Cognitive Matrices"
                  title="Thinking Frameworks"
                  description="Minimalist mental models designed to cut through confusion, balance competing impulses, and prevent decision paralysis."
                  aside={`${METHODS.length} Analytical Matrices`}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10">
                  {METHODS.map((m, i) => {
                    const tone = FRAMEWORK_COLOR_CYCLE[i % FRAMEWORK_COLOR_CYCLE.length];
                    return (
                      <article
                        key={m.slug}
                        data-toolkit-card
                        className="border border-outline-variant/60 bg-surface-container-lowest p-8 flex flex-col hover:border-primary/50 transition-colors"
                      >
                        <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3 mb-5">
                          <span className={`font-label-caps text-label-caps uppercase tracking-wider ${tone.text}`}>
                            Framework {String(i + 1).padStart(2, "0")} • {m.framework}
                          </span>
                          <span className="font-label-caps text-label-caps uppercase tracking-wider text-outline">
                            {m.topic.replace(/-/g, " ")}
                          </span>
                        </div>
                        <h3 className="text-[22px] font-normal font-headline-sm text-on-surface pb-2">
                          <Link href={`/toolkit/methods/${m.slug}`} className="hover:text-primary transition-colors">
                            {m.title}
                          </Link>
                        </h3>
                        <p className="font-body-default text-body-default text-on-surface-variant leading-relaxed pb-5">
                          {m.summary}
                        </p>
                        {/* Specimen: real numbered steps */}
                        <div className="bg-surface-container-low/50 border border-outline-variant/40 p-5 mb-6">
                          <ol className="space-y-2.5">
                            {m.steps.map((step, si) => (
                              <li key={step.title} className={`flex items-start gap-3 p-2 bg-surface-container-lowest/70 border-l ${tone.border}`}>
                                <span className="font-editorial-quote italic text-sm text-primary leading-none pt-0.5">
                                  {String(si + 1).padStart(2, "0")}
                                </span>
                                <div>
                                  <span className="text-[13px] font-medium text-on-surface">{step.title}</span>
                                  <span className="text-[12px] text-on-surface-variant"> — {step.detail.length > 90 ? `${step.detail.slice(0, 90)}…` : step.detail}</span>
                                </div>
                              </li>
                            ))}
                          </ol>
                        </div>
                        <div className="mt-auto pt-4 border-t border-outline-variant/30 flex items-center justify-between">
                          <span className="text-[11px] uppercase tracking-wider text-outline">
                            Estimated Review: {m.steps.length * 3} Mins
                          </span>
                          <Link
                            href={`/toolkit/methods/${m.slug}`}
                            className="font-label-caps text-label-caps uppercase tracking-wider text-primary hover:underline underline-offset-4"
                          >
                            Examine Matrix
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* ————————————— 5. PART IV — Quotes & Insights ————————————— */}
              <section
                id="section-quotes"
                data-toolkit-section="quotes"
                className="w-full py-16 border-t border-outline-variant/40 bg-surface-container-low/40"
              >
                <SectionOpener
                  part="PART IV"
                  eyebrow="Distilled Lines & Viewpoints"
                  title="Quotes & Insights"
                  description="Compressed wisdom from the mentor archive — each line preserved with its attribution, and each viewpoint balanced with editorial perspective."
                  aside="Browse the Full Quote Library"
                  href="/toolkit/quotes"
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
                  {QUOTES.slice(0, 6).map((q) => (
                    <article
                      key={q.slug}
                      data-toolkit-card
                      className="border border-outline-variant/60 bg-surface-container-lowest p-7 flex flex-col hover:border-primary/50 transition-colors"
                    >
                      <span className="font-label-caps text-label-caps uppercase tracking-wider text-outline pb-4">
                        {q.topic.replace(/-/g, " ")}
                      </span>
                      <blockquote className="font-editorial-quote italic text-[20px] leading-[30px] text-on-surface pb-4 flex-1">
                        “{q.text}”
                      </blockquote>
                      <p className="text-[12px] text-outline pb-4">{q.attribution}</p>
                      <div className="pt-4 border-t border-outline-variant/30">
                        <CopyButton text={q.text} label="Copy" />
                      </div>
                    </article>
                  ))}
                </div>
                <div className="pt-12">
                  <h3 className="font-headline-sm text-[22px] text-on-surface pb-6">
                    Insights — Viewpoints With Perspective
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {INSIGHTS.map((ins) => (
                      <article
                        key={ins.slug}
                        data-toolkit-card
                        className="border border-outline-variant/60 bg-surface-container-lowest p-7 hover:border-primary/50 transition-colors"
                      >
                        <h4 className="font-headline-sm text-[19px] text-on-surface pb-3">
                          <Link href={`/insights/${ins.slug}`} className="hover:text-primary transition-colors">
                            {ins.title}
                          </Link>
                        </h4>
                        <p className="text-body-sm font-body-sm text-on-surface leading-relaxed pb-3">
                          {ins.statement.length > 200 ? `${ins.statement.slice(0, 200)}…` : ins.statement}
                        </p>
                        <p className="text-[12px] text-on-surface-variant italic leading-relaxed pb-4">
                          {ins.perspective.length > 160 ? `${ins.perspective.slice(0, 160)}…` : ins.perspective}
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
                </div>
              </section>

              {/* ————————————— 6. A Mentor invitation ————————————— */}
              <section className="w-full py-16 border-t border-outline-variant/40 bg-surface">
                <div className="border border-outline-variant/60 bg-surface-container-low/50 p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
                  <div className="max-w-xl">
                    <div className="flex items-center gap-3 font-label-caps text-label-caps uppercase tracking-[0.2em] text-primary pb-4">
                      <span>The Practitioner&apos;s Notebook</span>
                      <span className="w-6 h-px bg-primary/40" aria-hidden="true" />
                      <span className="text-outline">Conversational Intelligence</span>
                    </div>
                    <h3 className="text-[24px] font-headline-sm text-on-surface pb-3">
                      Looking for tailored advice on a nuanced dilemma?
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      HerBecoming&apos;s archival mentor synthesizes custom conversational blueprints
                      and decision frameworks drawn from our complete library of essays and field
                      studies.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
                    <Link
                      href="/mentor"
                      className="inline-flex items-center gap-2.5 bg-primary text-on-primary font-label-ui px-6 py-3 rounded hover:bg-on-surface tracking-wide transition-colors"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 2c.55 4.73 3.27 7.45 8 8-4.73.55-7.45 3.27-8 8-.55-4.73-3.27-7.45-8-8 4.73-.55 7.45-3.27 8-8Z" />
                      </svg>
                      Consult A Mentor
                    </Link>
                    <Link
                      href="/toolkit/quotes"
                      className="inline-flex items-center gap-2.5 border border-outline-variant/70 bg-surface-container-lowest font-label-ui px-6 py-3 rounded hover:border-primary/50 tracking-wide transition-colors"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15Z" />
                      </svg>
                      Complete Archival Folio
                    </Link>
                  </div>
                </div>
              </section>
            </ToolkitExplorer>
          </div>
        </div>
      </CopyProvider>
    </main>
  );
}
