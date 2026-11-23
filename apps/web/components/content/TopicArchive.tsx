import Link from "next/link";
import { notFound } from "next/navigation";
import {
  INSIGHTS,
  articlesByTopic,
  topicBySlug,
  CATEGORIES,
  type CategoryKey,
} from "@/lib/content";
import { DispatchCard } from "@/components/content/DispatchCard";
import { TextLink } from "@/components/content/SectionHeader";
import { RelatedTopics } from "@/components/content/RelatedTopics";

type ColumnCategory = Extract<CategoryKey, "growth" | "relationships" | "career">;

/** Shared subtopic archive page: breadcrumb + topic header + article grid + insights. */
export function TopicArchive({
  category,
  topicSlug,
}: {
  category: ColumnCategory;
  topicSlug: string;
}) {
  const topic = topicBySlug(category, topicSlug);
  if (!topic) notFound();

  const catMeta = CATEGORIES.find((c) => c.key === category)!;
  const articles = articlesByTopic(topicSlug);
  const insights = INSIGHTS.filter((i) => i.topic === topicSlug);
  const isEmpty = articles.length === 0 && insights.length === 0;

  return (
    <main className="w-full pt-20">
      <section className="max-w-[1280px] mx-auto px-6 md:px-12 pt-12 pb-16 lg:pt-16 lg:pb-24 min-h-[calc(100vh-20rem)]">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-label-caps font-label-caps uppercase tracking-widest text-on-surface-variant mb-10"
        >
          <Link href="/" className="hover:text-primary transition-colors">
            Archive
          </Link>
          <span className="text-outline-variant" aria-hidden="true">/</span>
          <Link href={`/${category}`} className="hover:text-primary transition-colors">
            {catMeta.label}
          </Link>
          <span className="text-outline-variant" aria-hidden="true">/</span>
          <span className="text-primary">{topic.label}</span>
        </nav>

        {/* Topic header */}
        <div className="max-w-2xl mb-16 pb-8 border-b border-outline-variant">
          <h1 className="font-editorial text-headline-lg lg:text-[44px] lg:leading-[52px] text-on-surface mb-4">
            {topic.label}
          </h1>
          <p className="font-editorial italic text-xl text-on-surface-variant leading-[1.65]">
            {topic.description}
          </p>
        </div>

        {isEmpty ? (
          <div className="py-20 text-center">
            <p className="font-editorial italic text-2xl text-on-surface-variant mb-6">
              Nothing here yet. Try a different topic.
            </p>
            <TextLink href={`/${category}`}>Back to {catMeta.short}</TextLink>
          </div>
        ) : (
          <>
            {articles.length > 0 && (
              <div className="mb-20">
                <div className="flex items-center gap-3 mb-10 text-label-caps font-label-caps uppercase tracking-widest">
                  <span className="text-primary">Inquiries & Essays</span>
                  <span className="w-8 h-[1px] bg-outline-variant" aria-hidden="true" />
                  <span className="text-outline">
                    {articles.length} {articles.length === 1 ? "entry" : "entries"}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
                  {articles.map((a) => (
                    <DispatchCard key={a.slug} article={a} />
                  ))}
                </div>
              </div>
            )}

            {insights.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-10 text-label-caps font-label-caps uppercase tracking-widest">
                  <span className="text-tertiary">Distilled Insights</span>
                  <span className="w-8 h-[1px] bg-outline-variant" aria-hidden="true" />
                  <span className="text-outline">
                    {insights.length} {insights.length === 1 ? "perspective" : "perspectives"}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                  {insights.map((i) => (
                    <Link
                      key={i.slug}
                      href={`/insights/${i.slug}`}
                      className="group p-8 bg-surface-container-low/60 border-l-2 border-tertiary hover:bg-surface-container-low transition-colors"
                    >
                      <h3 className="font-editorial text-headline-sm text-on-surface mb-3 group-hover:text-primary transition-colors">
                        {i.title}
                      </h3>
                      <p className="font-editorial italic text-on-surface-variant leading-[1.6] mb-4">
                        “{i.statement}”
                      </p>
                      <span className="text-[11px] tracking-[0.16em] uppercase text-outline">
                        {i.sourceNote}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </section>

      <RelatedTopics topicSlug={topicSlug} />
    </main>
  );
}
