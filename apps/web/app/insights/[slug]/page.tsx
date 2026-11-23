import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INSIGHTS, ARTICLES } from "@/lib/content";
import { DispatchCard, categoryTone, categoryLabel } from "@/components/content/DispatchCard";
import { TextLink } from "@/components/content/SectionHeader";
import { RelatedTopics } from "@/components/content/RelatedTopics";

export function generateStaticParams() {
  return INSIGHTS.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const insight = INSIGHTS.find((i) => i.slug === params.slug);
  if (!insight) return {};
  return {
    title: insight.title,
    description: insight.summary,
    alternates: { canonical: `https://herbecoming.app/insights/${insight.slug}` },
  };
}

export default function InsightPage({ params }: { params: { slug: string } }) {
  const insight = INSIGHTS.find((i) => i.slug === params.slug);
  if (!insight) notFound();

  const related = ARTICLES.filter(
    (a) => a.relatedInsights.includes(insight.slug) || a.topic === insight.topic
  ).slice(0, 3);

  return (
    <main className="w-full pt-20">
      <article className="max-w-[860px] mx-auto px-6 md:px-12 pt-16 md:pt-20 pb-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-10 text-[11px] uppercase tracking-widest">
          <Link href="/" className="text-primary">Home</Link>
          <span className="text-outline/50 text-xs" aria-hidden="true">/</span>
          <Link href="/toolkit/quotes" className="text-on-surface-variant">Quotes & Insights</Link>
          <span className="text-outline/50 text-xs" aria-hidden="true">/</span>
          <span className="text-on-surface-variant">{insight.title}</span>
        </nav>

        <div className={`text-[11px] uppercase tracking-[0.2em] mb-6 ${categoryTone(insight.category)}`}>
          {categoryLabel(insight.category)} · Insight
        </div>

        <h1 className="font-editorial text-4xl sm:text-5xl md:text-[56px] leading-[1.1] tracking-tight text-on-surface mb-10">
          {insight.title}
        </h1>

        {/* Statement — the core viewpoint */}
        <blockquote className="border-y border-outline-variant py-12 mb-12">
          <p className="font-editorial-quote italic text-[26px] md:text-[30px] leading-[1.45] text-on-surface">
            “{insight.statement}”
          </p>
        </blockquote>

        {/* Editorial perspective */}
        <div className="mb-12">
          <span className="text-[11px] uppercase tracking-[0.2em] text-primary font-semibold block mb-4">
            An Editorial Perspective
          </span>
          <p className="font-body-reading text-[19px] leading-[1.85] text-on-surface">
            {insight.perspective}
          </p>
        </div>

        <div className="flex items-center gap-4 text-[12px] text-on-surface-variant border-t border-outline-variant pt-6">
          <span className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-primary font-editorial text-xs italic">
            HB
          </span>
          <div>
            <div className="text-[13px] font-medium text-on-surface">HerBecoming Editorial</div>
            <div className="text-[12px]">{insight.sourceNote}</div>
          </div>
        </div>
      </article>

      {/* Related reading */}
      {related.length > 0 && (
        <section className="w-full border-t border-outline-variant bg-surface-container-low/40 py-20">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <div className="flex items-end justify-between pb-6 mb-12 border-b border-outline-variant">
              <h2 className="font-headline-md text-headline-md text-on-surface">Related Essays</h2>
              <TextLink href={`/${insight.category}`}>Explore {categoryLabel(insight.category)}</TextLink>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {related.map((a) => (
                <DispatchCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      <RelatedTopics topicSlug={insight.topic} />
    </main>
  );
}
