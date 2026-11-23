import Link from "next/link";
import { findTopicBySlug, topicContentCount } from "@/lib/content";

const CATEGORY_SHORT: Record<string, string> = {
  growth: "Growth",
  relationships: "Relationships",
  career: "Career",
};

/**
 * Cross-topic recommendation band: reads the `related` map from the topic registry
 * and renders editorial index cards so a reader can move between topics without
 * going back to category navigation. Renders nothing when the topic has no
 * curated relations or none resolve to real content.
 */
export function RelatedTopics({
  topicSlug,
  eyebrow = "Continue Your Inquiry",
  title = "Where to Go Next",
}: {
  topicSlug: string;
  eyebrow?: string;
  title?: string;
}) {
  const current = findTopicBySlug(topicSlug);
  if (!current?.topic.related?.length) return null;

  const related = current.topic.related
    .map((slug) => findTopicBySlug(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))
    .map((t) => ({ ...t, count: topicContentCount(t.topic.slug) }))
    .filter((t) => t.count > 0);

  if (related.length === 0) return null;

  return (
    <section className="w-full border-t border-outline-variant bg-surface-container-low/40 py-16 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant pb-6 mb-12">
          <div>
            <span className="block font-label-caps text-label-caps uppercase tracking-[0.24em] text-primary mb-2">
              {eyebrow}
            </span>
            <h2 className="font-editorial text-headline-md lg:text-headline-lg text-on-surface tracking-tight">
              {title}
            </h2>
          </div>
          <p className="font-editorial italic text-on-surface-variant text-lg max-w-sm">
            Adjacent lines of inquiry, chosen for where this one tends to lead.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {related.map((t, i) => (
            <Link
              key={t.topic.slug}
              href={`/${t.category}/${t.topic.slug}`}
              className="group flex flex-col h-full"
            >
              <div className="flex items-baseline justify-between border-b border-outline-variant pb-3 mb-4">
                <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-primary">
                  {String(i + 1).padStart(2, "0")} / Next
                </span>
                <span className="font-label-caps text-[10px] uppercase tracking-[0.18em] text-outline">
                  {CATEGORY_SHORT[t.category] ?? t.category}
                </span>
              </div>
              <h3 className="font-editorial text-headline-sm text-on-surface mb-3 group-hover:text-primary transition-colors">
                {t.topic.label}
              </h3>
              <p className="font-body-default text-body-default text-on-surface-variant leading-relaxed mb-6">
                {t.topic.description}
              </p>
              <div className="mt-auto pt-3 border-t border-outline-variant flex items-center justify-between text-[11px] tracking-[0.16em] uppercase">
                <span className="text-on-surface-variant">
                  {t.count} {t.count === 1 ? "entry" : "entries"}
                </span>
                <span className="text-on-surface group-hover:text-primary group-hover:translate-x-1 transition-all" aria-hidden="true">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
