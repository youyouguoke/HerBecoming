import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CASES, ARTICLES } from "@/lib/content";
import { EditorialFrameBlock } from "@/components/toolkit/editorial-frame";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const c = CASES.find((x) => x.slug === params.slug);
  if (!c) return {};
  return {
    title: `${c.title} — Real-life Case`,
    description: c.summary,
    alternates: { canonical: `/toolkit/cases/${c.slug}` },
  };
}

function SequenceBlock({
  index,
  label,
  body,
}: {
  index: string;
  label: string;
  body: string;
}) {
  return (
    <div className="flex items-start gap-6 border-b border-outline-variant/40 py-8">
      <span className="font-editorial-quote italic text-[28px] text-primary leading-none pt-1 w-12 shrink-0">
        {index}
      </span>
      <div className="max-w-3xl">
        <h2 className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-primary pb-3">
          {label}
        </h2>
        <p className="font-body-reading text-[16px] md:text-[17px] font-light leading-[30px] text-on-surface">
          {body}
        </p>
      </div>
    </div>
  );
}

export default function CaseDetailPage({ params }: Props) {
  const c = CASES.find((x) => x.slug === params.slug);
  if (!c) notFound();

  const relatedCases = CASES.filter((x) => x.slug !== c.slug && x.category === c.category);
  const relatedArticles = ARTICLES.filter((a) => a.topic === c.topic).slice(0, 3);

  return (
    <main className="w-full bg-surface pt-20">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-12 md:py-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-wider text-outline pb-10">
          <Link href="/toolkit" className="hover:text-primary transition-colors">Toolkit</Link>
          <span aria-hidden="true">/</span>
          <Link href="/toolkit#section-cases" className="hover:text-primary transition-colors">Cases</Link>
          <span aria-hidden="true">/</span>
          <span className="text-on-surface">{c.category}</span>
        </nav>

        <div className="max-w-3xl pb-6">
          <div className="flex items-center gap-4 font-label-caps text-label-caps uppercase tracking-wider pb-5">
            <span className="text-primary border border-primary/40 px-2.5 py-1">{c.category}</span>
            <span className="text-outline">{c.readingTime} Min Study</span>
          </div>
          <h1 className="font-headline-lg text-[34px] md:text-[44px] md:leading-[52px] tracking-tight text-on-surface pb-5">
            {c.title}
          </h1>
          <p className="font-editorial-quote italic text-[20px] md:text-[22px] leading-[32px] text-on-surface-variant">
            {c.scenario}
          </p>
        </div>

        {/* Sequence: Background → Problem → Actions → Outcome */}
        <div className="border-t border-outline-variant/40 mb-10">
          <SequenceBlock index="01" label="Background" body={c.background} />
          <SequenceBlock index="02" label="Problem" body={c.problem} />
          <SequenceBlock index="03" label="Actions" body={c.actions} />
          <SequenceBlock index="04" label="Outcome" body={c.outcome} />
        </div>

        {/* Analysis */}
        <section className="max-w-3xl pb-12">
          <h2 className="font-headline-md text-headline-md text-on-surface pb-5">Analysis</h2>
          <p className="font-body-reading text-[16px] md:text-[17px] font-light leading-[30px] text-on-surface">
            {c.analysis}
          </p>
        </section>

        {/* Unified editorial standard */}
        <EditorialFrameBlock frame={c.editorialFrame} />

        {/* Lessons */}
        <section className="max-w-3xl pb-12">
          <h2 className="font-headline-md text-headline-md text-on-surface pb-6">Lessons</h2>
          <ol className="space-y-5">
            {c.lessons.map((lesson, i) => (
              <li key={lesson} className="flex items-start gap-5">
                <span className="font-editorial-quote italic text-[22px] text-primary leading-none pt-0.5 w-8 shrink-0">
                  {i + 1}.
                </span>
                <p className="font-body-default text-body-default leading-relaxed text-on-surface border-l border-outline-variant/60 pl-5 py-0.5">
                  {lesson}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Limitations */}
        <div className="max-w-3xl border-l-2 border-error bg-error-container/30 p-5 pl-6 mb-16">
          <div className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-error pb-1.5">
            Applicability Boundary
          </div>
          <p className="text-body-sm font-body-sm text-on-surface leading-relaxed">
            Individual case analysis, not a universal pattern. {c.limitations}
          </p>
        </div>

        {/* Related */}
        <section className="border-t border-outline-variant/40 pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {relatedCases.length > 0 && (
              <div>
                <h2 className="font-headline-md text-[24px] text-on-surface pb-6">
                  Related Dossiers — {c.category}
                </h2>
                <div className="space-y-4">
                  {relatedCases.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/toolkit/cases/${r.slug}`}
                      className="block border border-outline-variant/60 bg-surface-container-lowest p-5 hover:border-primary/50 transition-colors"
                    >
                      <div className="font-headline-sm text-[17px] text-on-surface pb-1.5">{r.title}</div>
                      <span className="text-[12px] text-outline">{r.readingTime} Min Study</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {relatedArticles.length > 0 && (
              <div>
                <h2 className="font-headline-md text-[24px] text-on-surface pb-6">
                  Related Reading
                </h2>
                <div className="space-y-4">
                  {relatedArticles.map((a) => (
                    <Link
                      key={a.slug}
                      href={`/articles/${a.slug}`}
                      className="block border border-outline-variant/60 bg-surface-container-lowest p-5 hover:border-primary/50 transition-colors"
                    >
                      <div className="font-headline-sm text-[17px] text-on-surface pb-1.5">{a.title}</div>
                      <span className="text-[12px] text-outline">{a.readingTime} Min Read</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
