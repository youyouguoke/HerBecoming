import type { Metadata } from "next";
import {
  ARTICLES,
  CASES,
  INSIGHTS,
  articlesByCategory,
  CATEGORY_TOPICS,
} from "@/lib/content";
import { ColumnLanding } from "@/components/content/ColumnLanding";

const essayCount = articlesByCategory("career").length;
const caseCount = CASES.filter((c) => c.category === "career").length;
const insightCount = INSIGHTS.filter((i) => i.category === "career").length;
// Real count of career subtopics that currently hold at least one content entry.
const pillarCount = CATEGORY_TOPICS.career.filter(
  (t) =>
    ARTICLES.some((a) => a.topic === t.slug) ||
    INSIGHTS.some((i) => i.topic === t.slug) ||
    CASES.some((c) => c.topic === t.slug)
).length;

export const metadata: Metadata = {
  title: "Career & Purpose — Build a Life of Your Own Making. | HerBecoming",
  description:
    "Explore career growth, financial awareness, personal value, and the architectural skills that help you shape your future — free from the prescribed rhythm of corporate conformity.",
  alternates: { canonical: "https://herbecoming.app/career" },
};

export default function CareerPage() {
  return (
    <ColumnLanding
      category="career"
      config={{
        hero: {
          eyebrowLeft: "Career & Ambition",
          eyebrowRight: "Volume IV",
          titlePre: "Build a Life of",
          titleAccent: "Your Own Making.",
          subhead:
            "Explore career growth, financial awareness, personal value, and the architectural skills that help you shape your future — free from the prescribed rhythm of corporate conformity.",
          primaryCta: { label: "Read Featured Lead", href: "#featured-lead" },
          secondaryCta: { label: "Vocation Matrix", href: "/toolkit#frameworks" },
          coverKey: "career-cover",
          plateCaption: "Studio Focus Note",
          plateRef: "“Quiet mastery over frantic momentum.”",
          variant: "landscape",
        },
        stats: [
          { value: String(essayCount).padStart(2, "0"), label: "Longform Essays" },
          { value: String(caseCount + insightCount).padStart(2, "0"), label: "Cases & Insights" },
          { value: String(pillarCount).padStart(2, "0"), label: "Core Pillars" },
        ],
        pillarEyebrow: "Thematic Pillars",
        pillarTitle: "Four Pathways of Craft & Agency",
        pillarNote:
          "Structured archives exploring psychological sovereignty, intentional compensation, authentic reputation, and cognitive energy.",
        featuredSlug: "wealth-mindset",
        featuredEyebrow: "Featured Monograph",
        featuredBadge: "Monograph of the Month",
        featuredLayout: "image-narrow",
        gridEyebrow: "Latest Thought",
        gridTitle: "Essays for the Deliberate Mind",
        gridNote:
          "Career and wealth inquiry from the archive — exchange, position, leverage, and energy, priced honestly.",
        featureCard: { kind: "case", slug: "upward-networking-without-begging" },
        spotlight: {
          eyebrow: "Women's Career Realities",
          title: "Inquiries the General Career Sites Rarely Ask",
          note:
            "Re-entry after a pause, the rules nobody writes down, money as the first freedom, and choosing under real constraints — the questions particular to women's working lives, taken seriously.",
          articleSlugs: [
            "returning-after-a-pause",
            "the-unwritten-rules",
            "financial-autonomy-first-freedom",
            "choosing-under-real-constraints",
          ],
        },
        axiom: {
          label: "Guiding Axiom",
          quote:
            "Ambition is not the hunger to outshine others; it is the courage to cultivate our deepest capacities.",
        },
        indexTeaser: {
          title: "Curated by the HerBecoming Editorial Board",
          body:
            "Looking for a specific theme or archival author from past volumes?",
          ctaLabel: "Search the Full Index",
          ctaHref: "/topics",
        },
        mentorCta: {
          eyebrow: "Intelligent Vocational Counsel",
          title: "Facing a Career Threshold? Confer With A Mentor.",
          body:
            "Discuss your career dilemmas, salary positioning, and value trade-offs with an intelligence trained on classical philosophy, ethical leadership, and intentional living. Not superficial corporate buzzwords — just grounded, incisive clarity.",
          chips: [
            "Should I accept this promotion at the cost of creative time?",
            "How do I articulate my worth without posturing?",
          ],
          buttonLabel: "Begin Vocational Inquiry",
          note: "Private · Unhurried · Insightful",
        },
      }}
    />
  );
}
