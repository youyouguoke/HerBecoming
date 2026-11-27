import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ARTICLES,
  articleBySlug,
  caseBySlug,
  scriptBySlug,
  topicBySlug,
} from "@/lib/content";
import type { Article, CaseStudy, Script } from "@/lib/content";
import { cover, COVER_POSITIONS } from "@/lib/content/images";
import { categoryLabel, topicLabel } from "@/components/content/DispatchCard";
import { DispatchCard } from "@/components/content/DispatchCard";
import { ReadingProgressBar } from "@/components/content/ReadingProgressBar";
import { ArticleActions } from "@/components/content/ArticleActions";
import { ArticleToc, type TocItem } from "@/components/content/ArticleToc";
import { CopyScriptButton } from "@/components/content/CopyScriptButton";
import { Markdown } from "@/components/content/Markdown";
import { RelatedTopics } from "@/components/content/RelatedTopics";

const BASE_URL = "https://herbecoming.app";

// —————————————————————————————— helpers ——————————————————————————————

function toRoman(n: number): string {
  const table: [number, string][] = [
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let out = "";
  let v = n;
  for (const [num, sym] of table) {
    while (v >= num) {
      out += sym;
      v -= num;
    }
  }
  return out;
}

/** `"quote" — citation (Source: …)` → pull-quote parts; falls back to whole string. */
function parseInsight(insight: string): { quote: string; cite?: string } {
  const m = insight.match(/^["""](.+)["”]\s*[—–]\s*(.+)$/s);
  if (m) return { quote: m[1], cite: m[2] };
  return { quote: insight };
}

function firstSentence(text: string): string {
  const m = text.match(/^(.+?[.!?])\s/);
  return m ? m[1] : text;
}

function formatUpdated(iso: string): string {
  return `Updated ${new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })}`;
}

function folio(article: Article): string {
  const idx = ARTICLES.findIndex((a) => a.slug === article.slug);
  const total = ARTICLES.length;
  return `Essay ${String(idx + 1).padStart(2, "0")} of ${String(total).padStart(2, "0")}`;
}

/** Title tag policy: ≤60 chars, cut at the last whole word, ellipsis marker. */
function truncateTitle(title: string): string {
  if (title.length <= 60) return title;
  const cut = title.slice(0, 60);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd() + "…";
}

function topicDisplay(article: Article): string {
  return topicBySlug(article.category, article.topic)?.label ?? topicLabel(article.topic);
}

// —————————————————————————————— metadata ——————————————————————————————

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = articleBySlug(params.slug);
  if (!article) return { title: "Article Not Found" };
  const img = cover(article.cover);
  return {
    title: truncateTitle(article.title),
    description: article.summary,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.summary,
      url: `/articles/${article.slug}`,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      images: [{ url: img.src, alt: img.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.summary,
      images: [img.src],
    },
  };
}

// —————————————————————————————— blocks ——————————————————————————————

function PullQuote({ insight }: { insight: string }) {
  const { quote, cite } = parseInsight(insight);
  return (
    <blockquote className="my-14 py-10 border-y border-outline-variant text-center sm:text-left">
      <div
        className="font-editorial text-[54px] text-primary/40 leading-none -mb-4 select-none"
        aria-hidden="true"
      >
        &ldquo;
      </div>
      <p className="font-editorial text-[26px] md:text-[30px] italic leading-[1.4] tracking-[-0.01em] text-on-surface">
        {quote}
      </p>
      {cite && (
        <cite className="block mt-5 text-[13px] not-italic text-on-surface-variant">
          &mdash; {cite}
        </cite>
      )}
    </blockquote>
  );
}

function NarrativeCaseBlock({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <div className="my-10 pl-6 sm:pl-8 border-l-2 border-primary py-1">
      <div className="font-label-caps text-label-caps uppercase tracking-widest text-primary mb-4">
        Narrative Case &mdash; {caseStudy.title}
      </div>
      <p className="text-[17px] leading-[1.8] mb-4">{caseStudy.background}</p>
      <p className="text-[17px] italic leading-[1.8] text-on-surface-variant mb-4">
        {caseStudy.problem}
      </p>
      <p className="text-[17px] leading-[1.8]">{caseStudy.outcome}</p>
    </div>
  );
}

function ReflectionBlock({ question }: { question: string }) {
  return (
    <div className="my-12 py-8 border-t border-b border-outline-variant">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
        <span className="font-label-caps text-label-caps uppercase tracking-widest text-primary">
          Reflection
        </span>
      </div>
      <p className="font-editorial text-[23px] italic leading-[1.4] text-on-surface">
        {question}
      </p>
    </div>
  );
}

function ScriptArchetypeBlock({ script }: { script: Script }) {
  const firstExpression = script.expressions[0];
  if (!firstExpression) return null;
  return (
    <div className="my-10 border-y border-outline-variant py-8 space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="font-label-caps text-label-caps uppercase tracking-widest text-primary">
          Script Archetype: {script.title}
        </span>
        <span className="text-[10px] uppercase tracking-widest text-on-surface-variant">
          {script.scriptCategory}
        </span>
      </div>
      <div>
        <div className="font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant mb-1.5">
          Context
        </div>
        <p className="text-sm text-on-surface-variant leading-relaxed">{script.scenario}</p>
      </div>
      <div className="py-4 border-l-2 border-primary pl-5">
        <div className="font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant mb-2">
          Verbatim Articulation
        </div>
        <p className="font-editorial text-[21px] md:text-[22px] italic leading-relaxed text-on-surface">
          &ldquo;{firstExpression.text}&rdquo;
        </p>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[15px] italic text-on-surface-variant leading-relaxed">
          {firstSentence(script.explanation)}
        </p>
        <CopyScriptButton text={firstExpression.text} />
      </div>
    </div>
  );
}

// —————————————————————————————— page ——————————————————————————————

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articleBySlug(params.slug);
  if (!article) notFound();

  const img = cover(article.cover);
  const categoryHref = `/${article.category}`;
  const relatedArticles = article.relatedArticles
    .map((s) => articleBySlug(s))
    .filter((a): a is Article => Boolean(a))
    .slice(0, 2);
  const relatedCases = article.relatedCases
    .map((s) => caseBySlug(s))
    .filter((c): c is CaseStudy => Boolean(c));
  const relatedScripts = article.relatedScripts
    .map((s) => scriptBySlug(s))
    .filter((s): s is Script => Boolean(s));
  const featuredScript = relatedScripts[0];

  const tocItems: TocItem[] = [
    ...article.sections.map((s, i) => ({
      id: `section-${i}`,
      label: s.heading,
    })),
    { id: "key-takeaways", label: "Key Takeaways" },
  ];

  // Inline placement of related blocks, echoing the digest's Part Two (case +
  // reflection) and Part Three (script) rhythm. With fewer than three
  // sections, they fall through to the closing cluster.
  const caseAnchor = article.sections.length > 2 ? 1 : article.sections.length - 1;
  const scriptAnchor = article.sections.length > 2 ? 2 : article.sections.length - 1;

  return (
    <main className="pt-20">
      <ReadingProgressBar />

      {/* ————— Editorial header ————— */}
      <header className="w-full max-w-[1240px] mx-auto px-6 md:px-12 pt-14 md:pt-20 pb-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-8">
          <Link
            href={categoryHref}
            className="font-label-caps text-label-caps uppercase tracking-widest text-primary hover:underline"
          >
            {categoryLabel(article.category)}
          </Link>
          <span className="text-outline/50 text-xs" aria-hidden="true">/</span>
          <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
            {topicDisplay(article)}
          </span>
          <span className="text-outline/50 text-xs" aria-hidden="true">/</span>
          <span className="font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant">
            {folio(article)}
          </span>
        </nav>

        <div className="max-w-4xl space-y-6">
          <h1 className="font-editorial text-[40px] sm:text-[48px] md:text-[58px] leading-[1.08] tracking-[-0.025em] font-normal text-on-surface">
            {article.title}
          </h1>
          <p className="font-editorial text-[22px] md:text-[25px] italic text-on-surface-variant max-w-3xl">
            {article.subtitle}
          </p>
        </div>

        <div className="mt-12 pt-6 border-t border-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3 text-[13px] text-on-surface-variant">
            <span
              className="w-9 h-9 rounded-full border border-outline-variant bg-surface-container flex items-center justify-center text-primary font-headline-sm text-xs italic shrink-0"
              aria-hidden="true"
            >
              HB
            </span>
            <span className="font-medium text-on-surface">{article.author.name}</span>
            <span aria-hidden="true">&bull;</span>
            <span>{article.readingTime} min read</span>
            <span aria-hidden="true">&bull;</span>
            <span>{formatUpdated(article.publishedAt)}</span>
          </div>
          <ArticleActions slug={article.slug} title={article.title} />
        </div>
      </header>

      {/* ————— Cinematic cover ————— */}
      <div className="max-w-[1240px] mx-auto px-6 md:px-12 mb-16 md:mb-20">
        <div className="relative w-full aspect-[21/9] min-h-[340px] md:min-h-[520px] overflow-hidden bg-outline-variant/60">
          <Image
            src={img.src}
            alt={img.alt}
            fill
            priority
            sizes="(max-width: 1240px) 100vw, 1240px"
            className={`object-cover grayscale-[10%] ${COVER_POSITIONS[article.cover] ?? ""}`}
          />
          <span className="absolute bottom-4 right-4 bg-surface/90 backdrop-blur-md px-3 py-1 border border-outline-variant text-on-surface-variant text-[10px] tracking-widest uppercase">
            Studio Archive &mdash; Plate 08
          </span>
        </div>
        <div className="mt-4 flex flex-col sm:flex-row justify-between gap-2 text-[13px] border-b border-outline-variant pb-4">
          <span className="text-on-surface-variant italic">Figure 1.0 &mdash; {img.alt}</span>
        </div>
      </div>

      {/* ————— Reading layout: body + sticky TOC ————— */}
      <div className="max-w-[1240px] mx-auto px-6 md:px-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <article className="lg:col-span-8 max-w-[720px] space-y-14 text-[19px] md:text-[20px] leading-[1.85] text-on-surface">
            {article.sections.map((section, i) => (
              <section key={i} id={`section-${i}`} className="scroll-mt-28">
                <div className="font-label-caps text-label-caps uppercase tracking-widest text-primary mb-3">
                  Part {toRoman(i + 1)}
                </div>
                <h2 className="font-editorial text-[30px] md:text-[34px] leading-[1.15] tracking-tight mb-6">
                  {section.heading}
                </h2>
                <Markdown dropCap={i === 0} className="[&>p+p]:mt-7">
                  {section.body}
                </Markdown>
                {section.insight && <PullQuote insight={section.insight} />}
                {i === caseAnchor && relatedCases.length > 0 && (
                  <>
                    {relatedCases.map((c) => (
                      <NarrativeCaseBlock key={c.slug} caseStudy={c} />
                    ))}
                    {article.reflectionQuestions[0] && (
                      <ReflectionBlock question={article.reflectionQuestions[0]} />
                    )}
                  </>
                )}
                {i === scriptAnchor && relatedScripts.length > 0 && (
                  <ScriptArchetypeBlock script={relatedScripts[0]} />
                )}
              </section>
            ))}

            {/* ————— Key takeaways ————— */}
            <section id="key-takeaways" className="scroll-mt-28">
              <div className="font-label-caps text-label-caps uppercase tracking-widest text-primary mb-3">
                Synthesized Principles
              </div>
              <h3 className="font-editorial text-[28px] md:text-[32px] tracking-tight mb-6">
                Key Takeaways
              </h3>
              <ol className="divide-y divide-outline-variant">
                {article.takeaways.map((t, i) => (
                  <li key={i} className="py-5 flex items-start gap-6">
                    <span className="font-headline-sm text-[18px] text-primary italic font-serif w-8 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[16px] leading-relaxed text-on-surface-variant">{t}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* ————— Practical application ————— */}
            <section>
              <div className="font-label-caps text-label-caps uppercase tracking-widest text-primary mb-3">
                Into Practice
              </div>
              <h3 className="font-editorial text-[28px] md:text-[32px] tracking-tight mb-6">
                Practical Application
              </h3>
              <Markdown className="[&>p+p]:mt-7 text-[17px] leading-[1.8]">
                {article.practicalApplication}
              </Markdown>
            </section>

            {/* ————— Reflection questions ————— */}
            <section>
              <div className="font-label-caps text-label-caps uppercase tracking-widest text-primary mb-3">
                Guided Inquiry
              </div>
              <h3 className="font-editorial text-[28px] md:text-[32px] tracking-tight mb-6">
                Reflection Questions
              </h3>
              <ol className="divide-y divide-outline-variant">
                {article.reflectionQuestions.map((q, i) => (
                  <li key={i} className="py-5 flex items-start gap-6">
                    <span className="font-headline-sm text-[18px] text-primary italic font-serif w-8 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[17px] leading-[1.8]">{q}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* ————— A Mentor CTA ————— */}
            <div className="pt-10 pb-6 border-t border-outline-variant">
              <div className="flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-widest text-primary mb-3">
                <span aria-hidden="true">&#10022;</span>
                <span>Inquiry Dialogue</span>
              </div>
              <h3 className="font-editorial text-[22px] md:text-[24px] tracking-tight">
                Want to explore this {topicDisplay(article).toLowerCase()} in your own life?
              </h3>
              <p className="text-[17px] leading-[1.8] text-on-surface-variant mt-3 max-w-2xl">
                A Mentor can help you work through this in the context of your own situation,
                pressure-testing the ideas above against what is actually happening in your life.
              </p>
              <Link
                href={`/mentor?context=${article.slug}`}
                className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-primary border-b border-primary/40 pb-0.5 hover:border-primary transition-colors"
              >
                <span>Discuss with A Mentor</span>
                <span className="text-[14px]" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </article>

          <ArticleToc items={tocItems} readingTime={article.readingTime} />
        </div>
      </div>

      {/* ————— Related reading ————— */}
      <section className="w-full bg-surface border-t border-outline-variant py-20">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant pb-5">
            <div>
              <div className="font-label-caps text-label-caps uppercase tracking-widest text-primary mb-2">
                Curated Reading Sequence
              </div>
              <h2 className="font-editorial text-[30px] md:text-[34px] tracking-tight">
                Further Inquiry in {categoryLabel(article.category)}
              </h2>
            </div>
            <Link
              href={categoryHref}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-primary hover:underline shrink-0"
            >
              <span>Explore {categoryLabel(article.category)} Archive</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {relatedArticles.map((a) => (
              <DispatchCard key={a.slug} article={a} />
            ))}
            {featuredScript && (
              <Link
                href={`/toolkit/scripts/${featuredScript.slug}`}
                className="group flex flex-col border-t border-outline-variant md:border-t-0 md:border-l md:pl-10 pt-6 md:pt-0"
              >
                <div className="flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-widest text-primary mb-3">
                  <span aria-hidden="true">&#10022;</span>
                  <span>Script Database</span>
                </div>
                <h3 className="font-editorial text-[21px] leading-snug mb-3 group-hover:text-primary transition-colors">
                  {featuredScript.title}
                </h3>
                <p className="text-[14px] text-on-surface-variant leading-relaxed line-clamp-2 mb-6">
                  {featuredScript.summary}
                </p>
                <span className="mt-auto text-[13px] text-primary group-hover:underline">
                  Open Script Vault
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>

      <RelatedTopics topicSlug={article.topic} eyebrow="Continue Your Inquiry" title="Take This Line of Thinking Further" />
    </main>
  );
}
