import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ARTICLES,
  SCRIPTS,
  CASES,
  METHODS,
  QUOTES,
  INSIGHTS,
  articlesByCategory,
} from "@/lib/content";
import { cover } from "@/lib/content/images";
import { SectionHeader, TextLink } from "@/components/content/SectionHeader";
import { PerspectiveGrid } from "@/components/home/PerspectiveGrid";
import { categoryTone } from "@/components/content/DispatchCard";

export const metadata: Metadata = {
  title: "HerBecoming — Women's Growth & Knowledge Platform",
  description:
    "A knowledge magazine for women's growth: cognition, self-worth, emotional wellbeing, relationships, career and wealth — plus conversation scripts, real-life cases and A Mentor, an AI guide grounded in the platform's editorial archive.",
  alternates: { canonical: "https://herbecoming.app/" },
};

const LEAD_SLUG = "strong-vs-fragile-mindset";
const SIDE_SLUGS = ["healthy-boundaries-in-love", "career-leverage"];

export default function Home() {
  const lead = ARTICLES.find((a) => a.slug === LEAD_SLUG)!;
  const side = SIDE_SLUGS.map((s) => ARTICLES.find((a) => a.slug === s)!);
  const leadCover = cover(lead.cover);
  const hero = cover("hero-home");
  const growthCover = cover("growth-cover");
  const relCover = cover("relationships-cover");
  const careerCover = cover("career-cover");

  const pillars = [
    {
      key: "growth",
      n: "01",
      title: "Growth",
      href: "/growth",
      img: growthCover,
      count: `${articlesByCategory("growth").length} Longform Essays`,
      desc: "Mindset, emotional wellbeing, and inner foundation. Navigating internal transitions with curiosity, resilience, and uncompromised self-compassion.",
    },
    {
      key: "relationships",
      n: "02",
      title: "Relationships",
      href: "/relationships",
      img: relCover,
      count: `${articlesByCategory("relationships").length} In-depth Guides`,
      desc: "Navigating deep connections, healthy communication, and boundaries. Deepening relational maturity without sacrificing personal integrity.",
    },
    {
      key: "career",
      n: "03",
      title: "Career & Purpose",
      href: "/career",
      img: careerCover,
      count: `${articlesByCategory("career").length} Frameworks & Cases`,
      desc: "Purpose, sustainable ambition, and navigating workplace dynamics. Building meaningful vocation while honoring your bodily limits.",
    },
  ];

  const ledger = [
    {
      n: "N° 01",
      title: "Conversation Scripts",
      sub: `${SCRIPTS.length} Preserved Blueprints`,
      desc: "Ready-to-adapt language for expressing needs, setting boundaries, and handling high-stakes conversations with equanimity.",
      cta: "Access Scripts",
      href: "/toolkit#scripts",
    },
    {
      n: "N° 02",
      title: "Real-life Cases",
      sub: `${CASES.length} Field Studies`,
      desc: "De-identified scenarios examining trade-offs in relationships, career transitions, and personal reinvention.",
      cta: "Examine Cases",
      href: "/toolkit#cases",
    },
    {
      n: "N° 03",
      title: "Thinking Frameworks",
      sub: `${METHODS.length} Mental Models`,
      desc: "Structured models for complex personal choices, opportunity evaluation, and long-horizon life design.",
      cta: "Review Models",
      href: "/toolkit#frameworks",
    },
    {
      n: "N° 04",
      title: "Quotes & Insights",
      sub: `${QUOTES.length + INSIGHTS.length} Distilled Perspectives`,
      desc: "Short, shareable distillations from the mentor archive — each paired with an editorial perspective on where it applies.",
      cta: "Browse Insights",
      href: "/toolkit/quotes",
    },
  ];

  return (
    <main className="w-full pt-20">
      {/* ————— Hero: Print Magazine Opening Spread ————— */}
      <section className="max-w-[1360px] mx-auto px-6 md:px-12 pt-12 md:pt-16 pb-20 md:pb-28">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-12 border-b border-outline-variant text-[11px] uppercase tracking-[0.2em] text-on-surface-variant">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
            <span>A Space for Women Becoming</span>
            <span className="text-outline-variant" aria-hidden="true">•</span>
            <span>Edition 2.0 — Intentional Living</span>
          </div>
          <div className="mt-2 sm:mt-0 font-light tracking-[0.16em]">
            A Knowledge Magazine • Published Continuously
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-7 flex flex-col justify-between pt-2">
            <h1 className="font-editorial text-5xl sm:text-6xl md:text-[76px] leading-[1.04] tracking-tight text-on-surface mb-10">
              Become More of{" "}
              <span className="italic text-primary block sm:inline">Yourself</span>.
            </h1>
            <p className="font-editorial text-xl sm:text-2xl text-on-surface-variant leading-[1.65] max-w-xl mb-12">
              Ideas, perspectives, and practical frameworks curated for women cultivating
              intellectual autonomy, emotional clarity, and an authentic inner compass.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-8 text-[12px] tracking-[0.18em] uppercase font-medium">
              <a href="#editors-picks" className="group pb-1 border-b border-on-surface hover:border-primary transition-colors">
                Explore Ideas
                <span className="inline-block ml-1.5 text-[15px] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
              </a>
              <a href="#topics" className="text-on-surface-variant hover:text-on-surface pb-1 border-b border-transparent hover:border-on-surface transition-colors">
                Discover Your Path
              </a>
            </div>
            <blockquote className="mt-20 pt-8 border-t border-outline-variant max-w-lg">
              <p className="font-editorial italic text-on-surface-variant text-lg sm:text-[19px] leading-[1.65]">
                “We do not grow by accumulation, but by the quiet shedding of expectations that
                were never truly ours to carry.”
              </p>
              <cite className="block not-italic font-sans text-[11px] tracking-[0.22em] uppercase text-primary font-medium mt-4">
                — Editorial Notebook, Edition 2.0
              </cite>
            </blockquote>
          </div>

          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <div className="relative w-full aspect-[4/5] bg-surface-container overflow-hidden">
              <Image
                src={hero.src}
                alt={hero.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover grayscale-[15%] contrast-[105%] hover:scale-[1.01] transition-transform duration-700 ease-out"
              />
            </div>
            <div className="pt-4 flex items-baseline justify-between text-[11px] tracking-[0.14em] text-on-surface-variant uppercase">
              <span>Inquiry N° 042 — Solitude</span>
              <span className="font-editorial italic normal-case text-[13px]">The Archive</span>
            </div>
          </div>
        </div>
      </section>

      {/* ————— Metric strip ————— */}
      <div className="w-full border-y border-outline-variant py-5 bg-surface-container-low/60">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 flex flex-wrap items-center justify-between gap-6 text-[11px] tracking-[0.18em] uppercase text-on-surface-variant">
          <div className="flex items-center gap-2.5">
            <span className="text-primary text-[17px] leading-none" aria-hidden="true">✦</span>
            <span className="text-on-surface font-medium">Curated Indices: Edition 2.0</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <span>Emotional Autonomy</span>
            <span className="text-outline-variant" aria-hidden="true">•</span>
            <span>Deliberate Cadence</span>
            <span className="text-outline-variant" aria-hidden="true">•</span>
            <span>Relational Depth</span>
            <span className="text-outline-variant" aria-hidden="true">•</span>
            <span>Independent Livelihood</span>
          </div>
          <div className="font-light">
            {ARTICLES.length} Longforms · {SCRIPTS.length} Scripts · {CASES.length} Cases · {METHODS.length} Frameworks
          </div>
        </div>
      </div>

      {/* ————— Editor's Picks ————— */}
      <section id="editors-picks" className="max-w-[1360px] mx-auto px-6 md:px-12 pt-24 pb-24">
        <SectionHeader
          eyebrow="Curated Longforms"
          title="Editor’s Picks"
          right={
            <p className="font-editorial italic text-on-surface-variant text-lg sm:text-xl max-w-sm">
              Ideas worth your time — crafted for slow, rigorous attention.
            </p>
          }
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Lead feature */}
          <Link href={`/articles/${lead.slug}`} className="group lg:col-span-7 flex flex-col">
            <div className="relative aspect-[16/10] bg-surface-container overflow-hidden mb-6">
              <Image
                src={leadCover.src}
                alt={leadCover.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover grayscale-[10%] transition-transform duration-700 ease-out group-hover:scale-[1.01]"
              />
            </div>
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-on-surface-variant mb-4">
              <span className="text-primary font-semibold">
                Growth / {lead.topic.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ")}
              </span>
              <span className="text-outline-variant" aria-hidden="true">•</span>
              <span>{lead.readingTime} min read</span>
            </div>
            <h3 className="font-editorial text-3xl sm:text-4xl leading-snug text-on-surface mb-4 group-hover:text-primary transition-colors">
              {lead.title}
            </h3>
            <p className="font-sans text-[16px] text-on-surface-variant leading-relaxed mb-8 max-w-2xl">
              {lead.summary}
            </p>
            <div className="pt-6 border-t border-outline-variant flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-primary font-editorial text-xs italic">
                  HB
                </span>
                <div>
                  <div className="text-[13px] font-medium text-on-surface">{lead.author.name}</div>
                  <div className="text-[11px] tracking-wider uppercase font-light text-on-surface-variant">
                    {lead.author.role}
                  </div>
                </div>
              </div>
              <span className="text-[11px] tracking-[0.18em] uppercase font-medium group-hover:text-primary transition-colors inline-flex items-center gap-1.5">
                Read Feature
                <span className="text-[16px] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
              </span>
            </div>
          </Link>

          {/* Side stories */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-outline-variant">
            {side.map((a, i) => {
              const img = cover(a.cover);
              return (
                <Link
                  key={a.slug}
                  href={`/articles/${a.slug}`}
                  className={`group flex flex-col ${i === 0 ? "pb-10" : "pt-10"}`}
                >
                  <div className="relative aspect-[16/9] bg-surface-container overflow-hidden mb-5">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover grayscale-[10%] transition-transform duration-700 ease-out group-hover:scale-[1.01]"
                    />
                  </div>
                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-on-surface-variant mb-3">
                    <span className={categoryTone(a.category) + " font-medium"}>
                      {a.category === "career" ? "Career & Purpose" : "Relationships"}
                    </span>
                    <span className="text-outline-variant" aria-hidden="true">•</span>
                    <span>{a.readingTime} min read</span>
                  </div>
                  <h4 className="font-editorial text-2xl leading-snug text-on-surface mb-3 group-hover:text-primary transition-colors">
                    {a.title}
                  </h4>
                  <p className="text-[14px] text-on-surface-variant leading-relaxed line-clamp-3">
                    {a.summary}
                  </p>
                  <div className="mt-4 flex justify-between items-baseline text-[11px] tracking-[0.16em] uppercase">
                    <span className="text-on-surface-variant">{a.author.name}</span>
                    <span className="inline-flex items-center gap-1 font-medium group-hover:text-primary transition-colors">
                      Read Story
                      <span className="text-[13px] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ————— Pillars of Inquiry ————— */}
      <section id="topics" className="w-full border-t border-outline-variant bg-surface-container-low/40 py-24">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-16">
            <span className="text-[11px] uppercase tracking-[0.24em] text-primary font-semibold block mb-2">
              Pillars of Inquiry
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-on-surface mb-4">
              Explore What Matters to You
            </h2>
            <p className="font-editorial italic text-xl text-on-surface-variant leading-relaxed">
              Three foundational territories of self-becoming, curated to support your personal,
              relational, and vocational development.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            {pillars.map((p) => (
              <Link key={p.key} href={p.href} className="group flex flex-col">
                <div className="relative aspect-[4/3] bg-surface-container overflow-hidden mb-6">
                  <Image
                    src={p.img.src}
                    alt={p.img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover grayscale-[10%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex items-baseline justify-between border-b border-outline-variant pb-3 mb-4">
                  <h3 className="text-2xl font-editorial text-on-surface">{p.title}</h3>
                  <span className="text-[11px] tracking-[0.2em] uppercase text-on-surface-variant">
                    {p.n} / Folio
                  </span>
                </div>
                <p className="text-[14px] text-on-surface-variant leading-relaxed mb-6">{p.desc}</p>
                <div className="mt-auto pt-2 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase">
                  <span className="text-on-surface-variant/70">{p.count}</span>
                  <span className="inline-flex items-center gap-1 font-medium group-hover:text-primary transition-colors">
                    Explore {p.title.replace(" & Purpose", "")}
                    <span className="text-[14px] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ————— Fresh Perspectives ————— */}
      <section className="max-w-[1360px] mx-auto px-6 md:px-12 py-24">
        <SectionHeader
          eyebrow="Latest Dispatches"
          title="Fresh Perspectives"
          right={
            <p className="font-editorial italic text-on-surface-variant text-lg sm:text-xl max-w-sm">
              The most recent essays from the editorial desk.
            </p>
          }
        />
        <PerspectiveGrid articles={ARTICLES} />
        <div className="mt-20 pt-8 border-t border-outline-variant flex justify-center">
          <TextLink href="/search">Browse the Complete Archival Index</TextLink>
        </div>
      </section>

      {/* ————— Knowledge You Can Put Into Practice ————— */}
      <section className="w-full border-t border-outline-variant bg-surface-container-low/50 py-24">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <SectionHeader
            eyebrow="Actionable Architecture"
            title="Knowledge You Can Put Into Practice"
            right={
              <p className="font-editorial italic text-on-surface-variant text-lg sm:text-xl max-w-sm">
                Concepts distilled into rigorous, practical resources for the quiet moments
                between contemplation and action.
              </p>
            }
          />
          <div className="divide-y divide-outline-variant border-b border-outline-variant">
            {ledger.map((row) => (
              <Link
                key={row.n}
                href={row.href}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline group hover:bg-surface/50 px-4 transition-colors"
              >
                <span className="md:col-span-1 text-[11px] tracking-[0.2em] uppercase text-on-surface-variant">
                  {row.n}
                </span>
                <div className="md:col-span-4">
                  <h3 className="font-editorial text-2xl text-on-surface group-hover:text-primary transition-colors">
                    {row.title}
                  </h3>
                  <span className="text-[11px] tracking-[0.16em] uppercase text-on-surface-variant mt-1 block">
                    {row.sub}
                  </span>
                </div>
                <p className="md:col-span-5 text-on-surface-variant text-[14px] leading-relaxed">
                  {row.desc}
                </p>
                <span className="md:col-span-2 text-right text-[11px] uppercase tracking-[0.18em] font-medium inline-flex items-center justify-end gap-1.5 group-hover:text-primary transition-colors">
                  {row.cta}
                  <span className="text-[14px] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="pt-8 flex flex-col sm:flex-row items-baseline justify-between text-[12px] text-on-surface-variant tracking-wide gap-4">
            <span className="font-editorial italic text-base text-on-surface">
              The Reflective Habit Index
            </span>
            <span>De-identified · Editorially reviewed · Expanded weekly</span>
          </div>
        </div>
      </section>

      {/* ————— A Mentor ————— */}
      <section id="a-mentor" className="max-w-[1360px] mx-auto px-6 md:px-12 py-24">
        <div className="border border-outline-variant p-10 md:p-16 lg:p-20 relative bg-surface-container-low/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-primary mb-4 font-semibold">
                <span aria-hidden="true">✦</span>
                <span>A Quiet Companion for Deliberate Thinking</span>
              </div>
              <h2 className="font-editorial text-4xl sm:text-5xl text-on-surface mb-6">
                Let’s Think It Through.
              </h2>
              <p className="font-editorial italic text-xl text-on-surface-variant leading-relaxed mb-6">
                A private conversational space grounded in HerBecoming’s curated essays, field
                studies, and distilled frameworks.
              </p>
              <p className="font-sans text-[14px] text-on-surface-variant leading-relaxed max-w-xl mb-10">
                Not a generic chatbot — an intellectual mirror designed to unpack internal
                contradictions, refine high-stakes choices, and help you hear your own voice above
                external chatter.
              </p>
              <div className="flex flex-wrap items-baseline gap-6">
                <TextLink href="/mentor">Enter the Dialogue Space</TextLink>
                <span className="text-[11px] tracking-wider uppercase text-on-surface-variant/60">
                  An AI service · Clearly labeled · Private & secure
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 border-l border-outline-variant lg:pl-12 pt-8 lg:pt-0">
              <span className="text-[10px] tracking-[0.22em] uppercase text-on-surface-variant block mb-3">
                From the Archive
              </span>
              <blockquote className="font-editorial italic text-lg sm:text-xl text-on-surface mb-4 leading-relaxed">
                “I was offered a promotion that requires constant travel, but I just found my
                equilibrium at home. How do I weigh ambition against inner calm?”
              </blockquote>
              <div className="pt-4 border-t border-outline-variant text-[13px] text-on-surface-variant leading-relaxed">
                <span className="text-[11px] uppercase tracking-wider text-primary block font-medium mb-1">
                  A Mentor Note:
                </span>
                “Let us examine whether ambition must always be outward-facing — or whether the
                deeper ambition here is protecting the sanctuary that fuels your clarity.”
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ————— Editorial Quotation Break ————— */}
      <section className="max-w-[900px] mx-auto px-6 py-20 text-center">
        <div className="w-12 h-px bg-outline-variant mx-auto mb-10" aria-hidden="true" />
        <blockquote className="font-editorial text-2xl sm:text-3xl md:text-[34px] italic leading-[1.6] text-on-surface mb-8">
          “The most dignified work you will ever do is to slowly and deliberately choose who you
          are becoming, regardless of who you were taught to be.”
        </blockquote>
        <cite className="text-[11px] tracking-[0.24em] uppercase text-on-surface-variant not-italic block">
          — HerBecoming Editorial Manifesto
        </cite>
        <div className="w-12 h-px bg-outline-variant mx-auto mt-10" aria-hidden="true" />
      </section>
    </main>
  );
}
