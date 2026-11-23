import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SCRIPTS, scriptsByCategory } from "@/lib/content";
import { CopyProvider, CopyButton } from "@/components/toolkit/copy-provider";
import { SCRIPT_CATEGORY_COLORS } from "@/components/toolkit/section-opener";
import { EditorialFrameBlock } from "@/components/toolkit/editorial-frame";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return SCRIPTS.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const script = SCRIPTS.find((s) => s.slug === params.slug);
  if (!script) return {};
  return {
    title: `${script.title} — Conversation Script`,
    description: script.summary,
    alternates: { canonical: `/toolkit/scripts/${script.slug}` },
  };
}

function Block({ label, body }: { label: string; body: string }) {
  return (
    <div className="border border-outline-variant/60 bg-surface-container-lowest p-7">
      <div className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-primary pb-3">
        {label}
      </div>
      <p className="font-body-default text-body-default leading-relaxed text-on-surface">{body}</p>
    </div>
  );
}

export default function ScriptDetailPage({ params }: Props) {
  const script = SCRIPTS.find((s) => s.slug === params.slug);
  if (!script) notFound();

  const tone = SCRIPT_CATEGORY_COLORS[script.scriptCategory] ?? SCRIPT_CATEGORY_COLORS["Expressing Needs"];
  const related = scriptsByCategory(script.scriptCategory).filter((s) => s.slug !== script.slug);

  return (
    <main className="w-full bg-surface pt-20">
      <CopyProvider>
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-12 md:py-16">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-wider text-outline pb-10">
            <Link href="/toolkit" className="hover:text-primary transition-colors">Toolkit</Link>
            <span aria-hidden="true">/</span>
            <Link href="/toolkit#section-scripts" className="hover:text-primary transition-colors">Scripts</Link>
            <span aria-hidden="true">/</span>
            <span className={tone.text}>{script.scriptCategory}</span>
          </nav>

          <div className="max-w-3xl pb-12">
            <span className={`inline-block font-label-caps text-label-caps uppercase tracking-wider border px-2.5 py-1 ${tone.label}`}>
              {script.scriptCategory}
            </span>
            <h1 className="font-headline-lg text-[36px] md:text-[46px] md:leading-[54px] tracking-tight text-on-surface pt-6 pb-5">
              {script.title}
            </h1>
            <p className="font-body-reading text-[17px] font-light leading-[30px] text-on-surface-variant">
              {script.summary}
            </p>
          </div>

          {/* Scenario / Problem / Objective */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-14">
            <Block label="Scenario" body={script.scenario} />
            <Block label="Problem" body={script.problem} />
            <Block label="Objective" body={script.objective} />
          </div>

          {/* Expressions */}
          <section className="pb-14">
            <h2 className="font-headline-md text-headline-md text-on-surface pb-8">
              Verbatim Blueprints
            </h2>
            <div className="space-y-6">
              {script.expressions.map((expr) => (
                <div
                  key={expr.label}
                  className="border border-outline-variant/60 bg-surface-container-lowest p-7 md:p-8"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="max-w-2xl">
                      <span className="font-label-caps text-label-caps uppercase tracking-wider text-primary pb-3 block">
                        {expr.label}
                      </span>
                      <blockquote className="border-l-2 border-primary/40 pl-4 py-1 italic font-editorial-quote text-[20px] leading-[32px] text-on-surface">
                        {expr.text}
                      </blockquote>
                    </div>
                    <CopyButton text={expr.text} label="Copy" className="shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Explanation */}
          <section className="pb-14 max-w-3xl">
            <h2 className="font-headline-md text-headline-md text-on-surface pb-5">
              Why This Works
            </h2>
            <p className="font-body-reading text-[17px] font-light leading-[30px] text-on-surface">
              {script.explanation}
            </p>
          </section>

          {/* Cautions */}
          <section className="pb-14 max-w-3xl">
            <h2 className="font-headline-md text-headline-md text-on-surface pb-5">Cautions</h2>
            <ul className="space-y-4">
              {script.cautions.map((caution) => (
                <li
                  key={caution}
                  className="border-l-2 border-error bg-error-container/30 p-4 pl-5 text-body-sm font-body-sm text-on-surface leading-relaxed"
                >
                  {caution}
                </li>
              ))}
            </ul>
          </section>

          {/* Unified editorial standard */}
          <EditorialFrameBlock frame={script.editorialFrame} />

          {/* Related scripts */}
          <section className="pb-16">
            <h2 className="font-headline-md text-headline-md text-on-surface pb-2">
              Related Scripts — {script.scriptCategory}
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant pb-8">
              More blueprints from the same dialogue family.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/toolkit/scripts/${r.slug}`}
                  className="border border-outline-variant/60 bg-surface-container-lowest p-6 hover:border-primary/50 transition-colors block"
                >
                  <span className={`font-label-caps text-label-caps uppercase tracking-wider ${tone.text}`}>
                    {r.scriptCategory}
                  </span>
                  <div className="font-headline-sm text-[19px] text-on-surface pt-2 pb-2">{r.title}</div>
                  <p className="text-[13px] text-on-surface-variant leading-relaxed">
                    {r.summary.length > 140 ? `${r.summary.slice(0, 140)}…` : r.summary}
                  </p>
                </Link>
              ))}
            </div>
          </section>

          {/* Ask A Mentor CTA */}
          <section className="border border-outline-variant/60 bg-surface-container-low/50 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-headline-sm text-[22px] text-on-surface pb-2">
                Want this shaped to your exact situation?
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                The archival mentor can rewrite any blueprint around your own scenario and counterpart.
              </p>
            </div>
            <Link
              href="/mentor"
              className="inline-flex items-center gap-2.5 bg-primary text-on-primary font-label-ui px-6 py-3 rounded hover:bg-on-surface tracking-wide transition-colors shrink-0"
            >
              Ask A Mentor
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </section>
        </div>
      </CopyProvider>
    </main>
  );
}
