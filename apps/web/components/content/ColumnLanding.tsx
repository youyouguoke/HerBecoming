import Link from "next/link";
import Image from "next/image";
import {
  ARTICLES,
  INSIGHTS,
  CASES,
  articlesByCategory,
  articlesByTopic,
  articleBySlug,
  caseBySlug,
  insightBySlug,
  methodBySlug,
  topicsFor,
  type CategoryKey,
} from "@/lib/content";
import { cover, type CoverKey } from "@/lib/content/images";
import { SectionHeader, TextLink } from "@/components/content/SectionHeader";
import {
  DispatchCard,
  categoryTone,
  categoryLabel,
  topicLabel,
} from "@/components/content/DispatchCard";

export type ColumnCategory = Extract<CategoryKey, "growth" | "relationships" | "career">;

interface HeroCta {
  label: string;
  href: string;
}

export interface ColumnLandingConfig {
  hero: {
    eyebrowLeft: string;
    eyebrowRight: string;
    titlePre: string;
    titleAccent: string;
    subhead: string;
    primaryCta: HeroCta;
    secondaryCta: HeroCta;
    coverKey: CoverKey;
    plateCaption?: string;
    plateRef?: string;
    /** Quote plate overlay (relationships hero). Omit for gradient caption plate. */
    quote?: { text: string; source: string };
    /** "portrait" = 4/5 plate; "landscape" = 520px crop + caption plate below. */
    variant?: "portrait" | "landscape";
  };
  /** Optional real-count stats band rendered under the hero CTAs. */
  stats?: { value: string; label: string }[];
  pillarEyebrow: string;
  pillarTitle: string;
  pillarNote: string;
  featuredSlug: string;
  featuredEyebrow: string;
  featuredBadge: string;
  featuredLayout?: "even" | "image-wide" | "image-narrow";
  gridEyebrow: string;
  gridTitle: string;
  gridNote: string;
  /** Horizontal feature card content (a real case or insight from this column). */
  featureCard: { kind: "case" | "insight"; slug: string };
  /** Growth only — Reflection inquiry card rotating a real article's questions. */
  reflection?: {
    articleSlug: string;
    badge: string;
    tag: string;
    intro: string;
    privacyNote: string;
    buttonLabel: string;
    linkLabel: string;
    linkHref: string;
  };
  /** Growth only — Toolkit integration rows linking real METHODS. */
  toolkitRows?: {
    eyebrow: string;
    title: string;
    linkLabel: string;
    linkHref: string;
    methodSlugs: string[];
  };
  /** Relationships only — two real CASES with category "relationships". */
  caseSlugs?: string[];
  /** Career only — Guiding Axiom margin note. */
  axiom?: { label: string; quote: string };
  /** Spotlight essays band — e.g. career: inquiries particular to women's working lives. */
  spotlight?: {
    eyebrow: string;
    title: string;
    note: string;
    articleSlugs: string[];
  };
  /** Career only — Index teaser row above the footer. */
  indexTeaser?: { title: string; body: string; ctaLabel: string; ctaHref: string };
  mentorCta: {
    eyebrow: string;
    title: string;
    body: string;
    chips?: string[];
    buttonLabel: string;
    note?: string;
  };
}

// ———————————————————————————— helpers (real counts only) ————————————————————————————

interface TopicCount {
  essays: number;
  insights: number;
  cases: number;
}

function topicCount(topicSlug: string): TopicCount {
  return {
    essays: articlesByTopic(topicSlug).length,
    insights: INSIGHTS.filter((i) => i.topic === topicSlug).length,
    cases: CASES.filter((c) => c.topic === topicSlug).length,
  };
}

function countLine({ essays, insights, cases }: TopicCount): string {
  const parts: string[] = [];
  if (essays > 0) parts.push(`${essays} ${essays === 1 ? "essay" : "essays"}`);
  if (insights > 0) parts.push(`${insights} ${insights === 1 ? "insight" : "insights"}`);
  if (cases > 0) parts.push(`${cases} ${cases === 1 ? "case study" : "case studies"}`);
  return parts.join(" · ");
}

const PILLAR_ACCENTS = [
  { text: "text-primary", border: "border-primary" },
  { text: "text-secondary", border: "border-secondary" },
  { text: "text-tertiary", border: "border-tertiary" },
  { text: "text-primary", border: "border-primary" },
];

const FEATURED_SPANS = {
  even: { img: "lg:col-span-6", text: "lg:col-span-6" },
  "image-wide": { img: "lg:col-span-7", text: "lg:col-span-5" },
  "image-narrow": { img: "lg:col-span-5", text: "lg:col-span-7" },
} as const;

// ———————————————————————————— component ————————————————————————————

export function ColumnLanding({
  category,
  config,
}: {
  category: ColumnCategory;
  config: ColumnLandingConfig;
}) {
  const articles = articlesByCategory(category);
  const featured = articleBySlug(config.featuredSlug);
  const gridArticles = articles.filter((a) => a.slug !== config.featuredSlug);
  const heroImg = cover(config.hero.coverKey);

  // Four pillar topics with real content, most-documented first (max 4).
  const pillars = topicsFor(category)
    .map((t) => ({ topic: t, count: topicCount(t.slug) }))
    .filter(({ count }) => count.essays + count.insights + count.cases > 0)
    .sort(
      (a, b) =>
        b.count.essays + b.count.insights + b.count.cases -
        (a.count.essays + a.count.insights + a.count.cases)
    )
    .slice(0, 4);

  const spans = FEATURED_SPANS[config.featuredLayout ?? "even"];
  const isLandscape = config.hero.variant === "landscape";

  return (
    <main className="w-full pt-20">
      {/* ————— S1 Hero ————— */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-12 pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className={isLandscape ? "lg:col-span-6 flex flex-col justify-center space-y-8 lg:pr-6" : "lg:col-span-7"}>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-label-caps font-label-caps uppercase text-primary tracking-widest">
                {config.hero.eyebrowLeft}
              </span>
              <span className="w-8 h-[1px] bg-primary/40" aria-hidden="true" />
              <span className="text-label-caps font-label-caps uppercase text-outline tracking-widest">
                {config.hero.eyebrowRight}
              </span>
            </div>
            <h1 className="font-editorial text-headline-lg lg:text-[48px] lg:leading-[56px] tracking-tight text-on-surface mb-6">
              {config.hero.titlePre}{" "}
              <span className="italic font-normal text-primary">{config.hero.titleAccent}</span>
            </h1>
            <p className="font-editorial text-subhead-lg text-on-surface-variant max-w-xl leading-[1.65] mb-8">
              {config.hero.subhead}
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href={config.hero.primaryCta.href}
                className="px-6 py-3 rounded bg-primary text-on-primary text-label-ui font-label-ui tracking-[0.04em] hover:bg-on-surface transition-colors"
              >
                {config.hero.primaryCta.label}
              </Link>
              <Link
                href={config.hero.secondaryCta.href}
                className="px-6 py-3 rounded bg-surface-container hover:bg-surface-container-high text-on-surface text-label-ui font-label-ui tracking-[0.04em] transition-colors"
              >
                {config.hero.secondaryCta.label}
              </Link>
            </div>
            {config.stats && config.stats.length > 0 && (
              <div className="pt-10 mt-6 border-t border-outline-variant/40 grid grid-cols-3 gap-6">
                {config.stats.map((s, i) => (
                  <div key={s.label} className={i > 0 ? "border-l border-outline-variant/40 pl-6" : ""}>
                    <div className="font-editorial text-headline-sm font-medium text-on-surface">
                      {s.value}
                    </div>
                    <div className="text-label-caps font-label-caps uppercase text-outline mt-1">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={isLandscape ? "lg:col-span-6 relative" : "lg:col-span-5 relative"}>
            {!isLandscape && (
              <div
                className="hidden sm:block absolute -top-4 -right-4 -z-10 w-32 h-32 bg-primary-fixed/20 rounded-full blur-2xl"
                aria-hidden="true"
              />
            )}
            {isLandscape ? (
              <div>
                <div className="relative w-full h-[420px] md:h-[520px] overflow-hidden bg-surface-container">
                  <Image
                    src={heroImg.src}
                    alt={heroImg.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover grayscale-[10%]"
                  />
                  {config.hero.plateCaption && (
                    <>
                      <div
                        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-inverse-surface/70 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                        <div>
                          <div className="text-label-caps font-label-caps uppercase text-primary-fixed tracking-widest mb-1">
                            {config.hero.plateCaption}
                          </div>
                          <p className="font-editorial italic text-inverse-on-surface text-lg leading-snug">
                            {config.hero.quote?.text ?? config.hero.plateRef}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
                {config.hero.plateCaption && (
                  <div className="p-4 border-b border-outline-variant flex items-baseline justify-between">
                    <span className="text-label-caps font-label-caps uppercase text-primary tracking-widest">
                      {config.hero.plateCaption}
                    </span>
                    <span className="font-editorial italic text-on-surface-variant text-[15px]">
                      {config.hero.plateRef}
                    </span>
                  </div>
                )}
                {config.axiom && (
                  <div className="hidden md:block pt-4 border-l-2 border-secondary pl-4 mt-6 max-w-md">
                    <div className="text-label-caps font-label-caps uppercase text-secondary font-semibold tracking-widest mb-2">
                      {config.axiom.label}
                    </div>
                    <p className="font-editorial italic text-on-surface-variant text-[16px] leading-[1.65]">
                      “{config.axiom.quote}”
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative w-full aspect-[4/5] rounded overflow-hidden shadow-xl bg-surface-container">
                <Image
                  src={heroImg.src}
                  alt={heroImg.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover grayscale-[10%]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-on-background/40 via-transparent to-transparent"
                  aria-hidden="true"
                />
                {config.hero.quote ? (
                  <div className="absolute bottom-6 left-6 right-6 p-5 bg-surface/95 backdrop-blur-sm border-l-2 border-primary">
                    <p className="font-editorial italic text-on-surface leading-[1.5] mb-2">
                      “{config.hero.quote.text}”
                    </p>
                    <span className="text-label-caps font-label-caps uppercase text-outline tracking-widest">
                      {config.hero.quote.source}
                    </span>
                  </div>
                ) : (
                  config.hero.plateCaption && (
                    <div className="absolute bottom-4 left-4 right-4 flex items-baseline justify-between">
                      <span className="text-label-caps font-label-caps uppercase text-surface tracking-widest drop-shadow">
                        {config.hero.plateCaption}
                      </span>
                      <span className="font-editorial italic text-surface text-[13px] drop-shadow">
                        {config.hero.plateRef}
                      </span>
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ————— S2 Four Pillars ————— */}
      {pillars.length > 0 && (
        <section className="w-full bg-surface py-16 lg:py-24 border-y border-outline-variant/40">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-outline-variant gap-4">
              <div>
                <span className="text-label-caps font-label-caps uppercase text-primary font-semibold tracking-widest block mb-2">
                  {config.pillarEyebrow}
                </span>
                <h2 className="font-editorial text-headline-md text-on-surface">
                  {config.pillarTitle}
                </h2>
              </div>
              <p className="text-body-sm font-body-sm text-on-surface-variant max-w-sm leading-relaxed">
                {config.pillarNote}
              </p>
            </div>
            <div
              className={`grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 ${
                pillars.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
              }`}
            >
              {pillars.map(({ topic, count }, i) => {
                const accent = PILLAR_ACCENTS[i % PILLAR_ACCENTS.length];
                return (
                  <Link
                    key={topic.slug}
                    href={`/${category}/${topic.slug}`}
                    className="group flex flex-col justify-between h-full pt-1 lg:border-r lg:border-outline-variant/30 lg:pr-8 last:border-r-0"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6 pb-2 border-b border-outline-variant/40">
                        <span className={`text-label-caps font-label-caps uppercase tracking-widest ${accent.text}`}>
                          0{i + 1} / Folio
                        </span>
                        <span className="text-label-caps font-label-caps uppercase text-outline">
                          {countLine(count)}
                        </span>
                      </div>
                      <h3 className="font-editorial text-headline-sm text-on-surface mb-3 group-hover:text-primary transition-colors">
                        {topic.label}
                      </h3>
                      <p className="text-body-default font-body-default text-on-surface-variant leading-relaxed">
                        {topic.description}
                      </p>
                    </div>
                    <div className="pt-8 mt-4 flex items-center gap-2 text-label-ui font-label-ui text-primary">
                      Explore {topic.label}
                      <span
                        className="text-[16px] transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ————— S3 Featured Lead ————— */}
      {featured && (
        <section id="featured-lead" className="max-w-[1280px] mx-auto px-6 md:px-12 py-16 lg:py-24 border-b border-outline-variant/40">
          <div className="flex items-center gap-3 mb-12 text-label-caps font-label-caps uppercase tracking-widest">
            <span className="text-primary">{config.featuredEyebrow}</span>
            <span className="w-8 h-[1px] bg-outline-variant" aria-hidden="true" />
            <span className="text-outline">{config.featuredBadge}</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <Link href={`/articles/${featured.slug}`} className={`group relative overflow-hidden ${spans.img}`}>
              <div className="relative aspect-[4/5] bg-surface-container overflow-hidden">
                <Image
                  src={cover(featured.cover).src}
                  alt={cover(featured.cover).alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover grayscale-[10%] transition-transform duration-700 ease-out group-hover:scale-[1.01]"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" aria-hidden="true" />
                <span className="absolute top-6 left-6 px-2.5 py-1 bg-surface/90 backdrop-blur-sm rounded text-label-caps font-label-caps uppercase tracking-widest text-primary">
                  {config.featuredBadge}
                </span>
              </div>
            </Link>
            <div className={`flex flex-col justify-between py-2 lg:py-4 ${spans.text}`}>
              <div>
                <div className="flex items-center gap-3 text-label-caps font-label-caps uppercase tracking-widest mb-5">
                  <span className={categoryTone(featured.category)}>{topicLabel(featured.topic)}</span>
                  <span className="text-outline-variant" aria-hidden="true">•</span>
                  <span className="text-outline">{featured.readingTime} min read</span>
                </div>
                <Link href={`/articles/${featured.slug}`} className="group">
                  <h2 className="font-editorial text-headline-lg lg:text-[44px] lg:leading-[52px] text-on-surface mb-5 group-hover:text-primary transition-colors">
                    {featured.title}
                  </h2>
                </Link>
                <p className="font-editorial italic text-primary text-xl leading-[1.65] mb-5">
                  “{featured.subtitle}”
                </p>
                <p className="text-body-reading font-body-reading text-on-surface-variant leading-[1.75]">
                  {featured.summary}
                </p>
              </div>
              <div className="pt-10 mt-8 border-t border-outline-variant flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center font-editorial text-primary">
                    {featured.author.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                  </span>
                  <div>
                    <div className="text-[13px] font-medium text-on-surface">{featured.author.name}</div>
                    <div className="text-[11px] tracking-wider uppercase font-light text-on-surface-variant">
                      {featured.author.role}
                    </div>
                  </div>
                </div>
                <Link
                  href={`/articles/${featured.slug}`}
                  className="px-6 py-3 rounded bg-primary text-on-primary text-label-ui font-label-ui tracking-[0.04em] hover:bg-on-surface transition-colors"
                >
                  Read Essay
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ————— S4 Articles grid + horizontal feature card ————— */}
      <section id="articles-grid" className="w-full bg-surface py-16 lg:py-24 border-b border-outline-variant/40">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-outline-variant gap-4">
            <div>
              <span className="text-label-caps font-label-caps uppercase text-primary font-semibold tracking-widest block mb-2">
                {config.gridEyebrow}
              </span>
              <h2 className="font-editorial text-headline-lg text-on-surface">{config.gridTitle}</h2>
            </div>
            <p className="text-body-sm font-body-sm text-on-surface-variant max-w-sm leading-relaxed">
              {config.gridNote}
            </p>
          </div>

          {gridArticles.length === 0 && !config.featureCard ? (
            <p className="text-on-surface-variant font-editorial italic text-xl">
              Nothing here yet. Try a different topic.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
              {gridArticles.map((a) => (
                <DispatchCard key={a.slug} article={a} />
              ))}
              <FeatureCard kind={config.featureCard.kind} slug={config.featureCard.slug} />
            </div>
          )}
        </div>
      </section>

      {/* ————— S4b Spotlight essays band ————— */}
      {config.spotlight && (
        <section className="w-full py-16 lg:py-24 border-b border-outline-variant/40 bg-surface-container-low/40">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant pb-6 mb-12">
              <div>
                <span className="text-label-caps font-label-caps uppercase text-primary font-semibold tracking-widest block mb-2">
                  {config.spotlight.eyebrow}
                </span>
                <h2 className="font-editorial text-headline-lg text-on-surface">{config.spotlight.title}</h2>
              </div>
              <p className="text-body-sm font-body-sm text-on-surface-variant max-w-sm leading-relaxed">
                {config.spotlight.note}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
              {config.spotlight.articleSlugs.map((slug) => {
                const a = articleBySlug(slug);
                if (!a) return null;
                return (
                  <Link key={slug} href={`/articles/${a.slug}`} className="group flex gap-6 lg:gap-8 items-start">
                    <div className="relative w-32 lg:w-40 aspect-[4/5] shrink-0 overflow-hidden bg-surface-container">
                      {/* eslint-disable-next-line jsx-a11y/alt-text */}
                      <Image
                        src={cover(a.cover).src}
                        alt={cover(a.cover).alt}
                        fill
                        sizes="160px"
                        className="object-cover grayscale-[10%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase mb-2.5">
                        <span className="text-primary">{topicLabel(a.topic)}</span>
                        <span className="text-outline-variant" aria-hidden="true">•</span>
                        <span className="text-on-surface-variant">{a.readingTime} min read</span>
                      </div>
                      <h3 className="font-editorial text-[22px] leading-snug text-on-surface mb-3 group-hover:text-primary transition-colors">
                        {a.title}
                      </h3>
                      <p className="text-[14px] text-on-surface-variant leading-relaxed line-clamp-3">
                        {a.summary}
                      </p>
                      <span className="mt-4 text-[11px] tracking-[0.16em] uppercase text-on-surface group-hover:text-primary transition-colors">
                        Read Essay →
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ————— S5a Growth: Reflection inquiry card ————— */}
      {config.reflection && <ReflectionBlock config={config.reflection} />}

      {/* ————— S5b Growth: Toolkit integration rows ————— */}
      {config.toolkitRows && (
        <section className="w-full py-16 lg:py-24 border-b border-outline-variant/40">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-4 gap-4">
              <div>
                <span className="text-label-caps font-label-caps uppercase text-primary font-semibold tracking-widest block mb-2">
                  {config.toolkitRows.eyebrow}
                </span>
                <h2 className="font-editorial text-headline-md text-on-surface">{config.toolkitRows.title}</h2>
              </div>
              <TextLink href={config.toolkitRows.linkHref}>{config.toolkitRows.linkLabel}</TextLink>
            </div>
            <div className="divide-y divide-outline-variant/40 border-b border-outline-variant/40">
              {config.toolkitRows.methodSlugs.map((slug) => {
                const m = methodBySlug(slug);
                if (!m) return null;
                return (
                  <div
                    key={slug}
                    className="py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 group"
                  >
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-3 text-label-caps font-label-caps uppercase tracking-widest mb-2">
                        <span className="text-secondary">{m.framework}</span>
                        <span className="text-outline-variant" aria-hidden="true">•</span>
                        <span className="text-outline">{m.tags.join(" / ")}</span>
                      </div>
                      <h3 className="font-editorial text-headline-sm text-on-surface mb-2 group-hover:text-primary transition-colors">
                        {m.title}
                      </h3>
                      <p className="text-body-default font-body-default text-on-surface-variant leading-relaxed">
                        {m.summary}
                      </p>
                    </div>
                    <Link
                      href={`/toolkit/methods/${m.slug}`}
                      className="shrink-0 px-6 py-2.5 rounded border border-outline-variant/60 text-label-ui font-label-ui hover:bg-primary hover:text-on-primary hover:border-primary transition-colors"
                    >
                      Open Framework
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ————— S5c Relationships: Real-Life Case Inquiries ————— */}
      {config.caseSlugs && config.caseSlugs.length > 0 && (
        <section className="w-full py-16 lg:py-24 border-b border-outline-variant/40 bg-surface-container-low/40">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <div className="max-w-2xl mb-12">
              <span className="text-label-caps font-label-caps uppercase text-primary font-semibold tracking-widest block mb-2">
                Living Archetypes
              </span>
              <h2 className="font-editorial text-headline-md text-on-surface mb-3">
                Real-Life Case Inquiries
              </h2>
              <p className="font-editorial italic text-lg text-on-surface-variant leading-relaxed">
                Anonymized, editorially reviewed dilemmas from the archive — how the frameworks
                translate into living practice.
              </p>
              <p className="mt-4 text-[13px] text-on-surface-variant leading-relaxed border-l-2 border-outline-variant pl-4">
                Each case is one person&apos;s documented situation, read through the archive&apos;s
                perspective with an editorial counterweight. Cases are discussions of experience —
                not universal rules, and not prescriptions for how relationships should be run.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {config.caseSlugs.map((slug) => {
                const c = caseBySlug(slug);
                if (!c) return null;
                return (
                  <article key={slug} className="flex flex-col">
                    <div className="flex items-center gap-3 text-label-caps font-label-caps uppercase tracking-widest mb-3">
                      <span className="text-secondary">Case Study</span>
                      <span className="text-outline-variant" aria-hidden="true">•</span>
                      <span className="text-outline">{topicLabel(c.topic)}</span>
                      <span className="text-outline-variant" aria-hidden="true">•</span>
                      <span className="text-outline">{c.readingTime} min study</span>
                    </div>
                    <h3 className="font-editorial text-headline-sm text-on-surface mb-4">{c.title}</h3>
                    <p className="text-body-default font-body-default text-on-surface-variant leading-relaxed mb-6">
                      {c.summary}
                    </p>
                    <div className="p-6 bg-surface-container-low border-l-2 border-secondary mb-6">
                      <div className="text-label-caps font-label-caps uppercase text-secondary font-semibold tracking-widest mb-3">
                        Key Takeaways
                      </div>
                      <ul className="space-y-2.5">
                        {c.lessons.slice(0, 3).map((lesson) => (
                          <li key={lesson} className="flex items-start gap-2.5 text-[14px] text-on-surface-variant leading-relaxed">
                            <span className="text-tertiary mt-0.5" aria-hidden="true">✓</span>
                            {lesson}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-auto pt-4 border-t border-outline-variant/40 flex items-center justify-between gap-4">
                      <span className="text-label-caps font-label-caps uppercase text-tertiary tracking-widest">
                        Individual case — not a universal pattern
                      </span>
                      <TextLink href={`/toolkit/cases/${c.slug}`}>Read Complete Case Analysis</TextLink>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ————— Mentor CTA (light band only) ————— */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="border-y border-outline-variant py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-primary" aria-hidden="true">✦</span>
              <span className="text-label-caps font-label-caps uppercase text-primary tracking-widest">
                {config.mentorCta.eyebrow}
              </span>
            </div>
            <h2 className="font-editorial text-headline-lg md:text-[38px] md:leading-[46px] text-on-surface mb-5">
              {config.mentorCta.title}
            </h2>
            <p className="text-body-reading font-body-reading text-on-surface-variant leading-[1.7] max-w-2xl mb-6">
              {config.mentorCta.body}
            </p>
            {config.mentorCta.chips && config.mentorCta.chips.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {config.mentorCta.chips.map((chip) => (
                  <span
                    key={chip}
                    className="text-xs px-3 py-1 rounded-full bg-surface-container text-on-surface-variant"
                  >
                    “{chip}”
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
            <Link
              href="/mentor"
              className="px-8 py-3.5 rounded bg-primary text-on-primary text-label-ui font-label-ui tracking-[0.04em] hover:bg-on-surface transition-colors"
            >
              {config.mentorCta.buttonLabel}
            </Link>
            {config.mentorCta.note && (
              <span className="text-[11px] tracking-[0.14em] uppercase text-outline">
                {config.mentorCta.note}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* ————— S7 Career: Index teaser ————— */}
      {config.indexTeaser && (
        <section className="max-w-[1280px] mx-auto px-6 md:px-12 pb-20">
          <div className="pt-8 border-t border-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-editorial text-headline-sm text-on-surface mb-1">
                {config.indexTeaser.title}
              </h3>
              <p className="text-body-default font-body-default text-on-surface-variant">
                {config.indexTeaser.body}
              </p>
            </div>
            <Link
              href={config.indexTeaser.ctaHref}
              className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-surface-container text-label-ui font-label-ui rounded hover:bg-surface-container-high transition-colors"
            >
              {config.indexTeaser.ctaLabel}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}

// ———————————————————————————— horizontal feature card ————————————————————————————

function FeatureCard({ kind, slug }: { kind: "case" | "insight"; slug: string }) {
  if (kind === "case") {
    const c = caseBySlug(slug);
    if (!c) return null;
    return (
      <Link
        href={`/toolkit/cases/${c.slug}`}
        className="group md:col-span-2 lg:col-span-2 flex flex-col md:flex-row gap-8 items-start pt-6 border-t border-outline-variant"
      >
        <div className="w-full md:w-1/2">
          <div className="flex items-center gap-3 text-label-caps font-label-caps uppercase tracking-widest mb-3">
            <span className="text-tertiary">Field Case</span>
            <span className="text-outline-variant" aria-hidden="true">•</span>
            <span className="text-outline">{topicLabel(c.topic)}</span>
          </div>
          <h3 className="font-editorial text-headline-md text-on-surface mb-3 group-hover:text-primary transition-colors">
            {c.title}
          </h3>
        </div>
        <div className="w-full md:w-1/2">
          <p className="text-body-default font-body-default text-on-surface-variant leading-relaxed mb-5">
            {c.summary}
          </p>
          <span className="inline-flex items-center gap-1.5 text-label-ui font-label-ui text-primary pb-1 border-b border-primary">
            Examine Case Breakdown
            <span className="text-[15px] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    );
  }
  const i = insightBySlug(slug);
  if (!i) return null;
  return (
    <Link
      href={`/insights/${i.slug}`}
      className="group md:col-span-2 lg:col-span-2 flex flex-col md:flex-row gap-8 items-start pt-6 border-t border-outline-variant"
    >
      <div className="w-full md:w-1/2">
        <div className="flex items-center gap-3 text-label-caps font-label-caps uppercase tracking-widest mb-3">
          <span className="text-tertiary">Thinking Framework</span>
          <span className="text-outline-variant" aria-hidden="true">•</span>
          <span className="text-outline">{topicLabel(i.topic)}</span>
        </div>
        <h3 className="font-editorial text-headline-md text-on-surface mb-3 group-hover:text-primary transition-colors">
          {i.title}
        </h3>
      </div>
      <div className="w-full md:w-1/2">
        <p className="font-editorial italic text-on-surface leading-[1.6] mb-5">“{i.statement}”</p>
        <span className="inline-flex items-center gap-1.5 text-label-ui font-label-ui text-primary pb-1 border-b border-primary">
          Examine Framework
          <span className="text-[15px] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}

// ———————————————————————————— growth reflection block ————————————————————————————

function ReflectionBlock({
  config,
}: {
  config: NonNullable<ColumnLandingConfig["reflection"]>;
}) {
  const article = articleBySlug(config.articleSlug);
  if (!article || article.reflectionQuestions.length === 0) return null;
  // Rotate through the article's real reflection questions, one per day.
  const dayIndex = Math.floor(Date.now() / 86_400_000) % article.reflectionQuestions.length;
  const question = article.reflectionQuestions[dayIndex];

  return (
    <section id="reflection-inquiry" className="w-full bg-surface-container-low py-24 lg:py-32 relative overflow-hidden border-b border-outline-variant/40">
      <div
        className="absolute -top-20 -right-20 w-96 h-96 bg-secondary-fixed/20 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div className="max-w-[780px] mx-auto px-6 md:px-12 text-center relative">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded bg-primary/10 text-label-caps font-label-caps uppercase tracking-widest text-primary mb-6">
          ✦ {config.badge}
        </span>
        <h2 className="font-editorial text-headline-lg lg:text-[44px] lg:leading-[52px] text-on-surface mb-4">
          Take a Moment to Reflect
        </h2>
        <p className="font-editorial italic text-lg text-on-surface-variant leading-relaxed mb-12">
          {config.intro}
        </p>
        <div className="bg-surface p-10 md:p-16 border-y border-outline-variant/50 text-left relative">
          <div className="flex items-center justify-between mb-8 text-label-caps font-label-caps uppercase tracking-widest">
            <span className="text-outline">{config.tag}</span>
            <span className="text-primary font-semibold">From “{article.title}”</span>
          </div>
          <blockquote className="font-editorial italic text-editorial-quote text-primary leading-[1.5] mb-6">
            “{question}”
          </blockquote>
          <p className="text-body-default font-body-default text-on-surface-variant leading-relaxed mb-8">
            Carry the question with you today. There is nothing to submit — the inquiry itself is
            the practice.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-outline-variant/40">
            <span className="text-label-caps font-label-caps uppercase text-outline tracking-widest">
              {config.privacyNote}
            </span>
            <Link
              href={`/articles/${article.slug}`}
              className="px-6 py-2.5 rounded bg-primary text-on-primary text-label-ui font-label-ui hover:bg-on-surface transition-colors"
            >
              {config.buttonLabel}
            </Link>
          </div>
        </div>
        <div className="mt-8">
          <TextLink href={config.linkHref}>{config.linkLabel}</TextLink>
        </div>
      </div>
    </section>
  );
}
