import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { METHODS } from "@/lib/content";
import { EditorialFrameBlock } from "@/components/toolkit/editorial-frame";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return METHODS.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const m = METHODS.find((x) => x.slug === params.slug);
  if (!m) return {};
  return {
    title: `${m.title} — Thinking Framework`,
    description: m.summary,
    alternates: { canonical: `/toolkit/methods/${m.slug}` },
  };
}

export default function MethodDetailPage({ params }: Props) {
  const m = METHODS.find((x) => x.slug === params.slug);
  if (!m) notFound();

  const index = METHODS.findIndex((x) => x.slug === m.slug);
  const related = METHODS.filter((x) => x.slug !== m.slug);

  return (
    <main className="w-full bg-surface pt-20">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-12 md:py-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-wider text-outline pb-10">
          <Link href="/toolkit" className="hover:text-primary transition-colors">Toolkit</Link>
          <span aria-hidden="true">/</span>
          <Link href="/toolkit#section-frameworks" className="hover:text-primary transition-colors">Frameworks</Link>
          <span aria-hidden="true">/</span>
          <span className="text-on-surface">{m.framework}</span>
        </nav>

        <div className="max-w-3xl pb-12">
          <div className="flex items-center gap-4 font-label-caps text-label-caps uppercase tracking-wider pb-5">
            <span className="text-primary border border-primary/40 px-2.5 py-1">
              Framework {String(index + 1).padStart(2, "0")} • {m.framework}
            </span>
            <span className="text-outline">Estimated Review: {m.steps.length * 3} Mins</span>
          </div>
          <h1 className="font-headline-lg text-[34px] md:text-[44px] md:leading-[52px] tracking-tight text-on-surface pb-6">
            {m.title}
          </h1>
          <p className="font-body-reading text-[17px] font-light leading-[30px] text-on-surface pb-8">
            {m.intro}
          </p>
          <div className="border border-outline-variant/60 bg-surface-container-low/60 p-6">
            <div className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-primary pb-2">
              When To Use
            </div>
            <p className="font-body-sm text-body-sm text-on-surface leading-relaxed">{m.whenToUse}</p>
          </div>
        </div>

        {/* Steps — main visual */}
        <section className="pb-14">
          <h2 className="font-headline-md text-headline-md text-on-surface pb-8">
            The {m.steps.length}-Step Sequence
          </h2>
          <div className="bg-surface-container-lowest border border-outline-variant/60 p-7 md:p-10">
            <ol className="relative space-y-0">
              {m.steps.map((step, i) => (
                <li key={step.title} className="relative flex items-start gap-6 pb-10 last:pb-0">
                  {/* connector line */}
                  {i < m.steps.length - 1 && (
                    <span
                      className="absolute left-[19px] top-10 bottom-0 w-px bg-outline-variant"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 w-10 h-10 shrink-0 rounded-full bg-primary-fixed/30 border border-primary/40 flex items-center justify-center font-editorial-quote italic text-primary text-[16px]">
                    {i + 1}
                  </span>
                  <div className="pt-1.5 max-w-2xl">
                    <h3 className="font-headline-sm text-[20px] text-on-surface pb-2">{step.title}</h3>
                    <p className="font-body-default text-body-default leading-relaxed text-on-surface-variant">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Example */}
        <section className="pb-14 max-w-3xl">
          <h2 className="font-headline-md text-headline-md text-on-surface pb-5">Worked Example</h2>
          <div className="border-l-2 border-secondary bg-surface-container-low/60 p-6">
            <p className="font-body-reading text-[16px] font-light leading-[30px] text-on-surface">
              {m.example}
            </p>
          </div>
        </section>

        {/* Practice */}
        <section className="pb-16 max-w-3xl">
          <h2 className="font-headline-md text-headline-md text-on-surface pb-5">Self-Practice</h2>
          <div className="border border-tertiary/40 bg-tertiary-fixed/20 p-7">
            <div className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-tertiary pb-3">
              Try It Tonight
            </div>
            <p className="font-body-default text-body-default leading-relaxed text-on-surface">
              {m.practice}
            </p>
          </div>
        </section>

        {/* Unified editorial standard */}
        <EditorialFrameBlock frame={m.editorialFrame} />

        {/* Related methods */}
        <section className="border-t border-outline-variant/40 pt-12">
          <h2 className="font-headline-md text-[24px] text-on-surface pb-6">
            Related Frameworks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/toolkit/methods/${r.slug}`}
                className="block border border-outline-variant/60 bg-surface-container-lowest p-6 hover:border-primary/50 transition-colors"
              >
                <span className="font-label-caps text-label-caps uppercase tracking-wider text-primary">
                  {r.framework}
                </span>
                <div className="font-headline-sm text-[18px] text-on-surface pt-2 pb-2">{r.title}</div>
                <p className="text-[13px] text-on-surface-variant leading-relaxed">
                  {r.summary.length > 140 ? `${r.summary.slice(0, 140)}…` : r.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
