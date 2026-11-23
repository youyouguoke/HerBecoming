import type { Metadata } from "next";
import {
  CASES,
  SCRIPTS,
  articlesByCategory,
  CATEGORY_TOPICS,
} from "@/lib/content";
import { ColumnLanding } from "@/components/content/ColumnLanding";

const relationshipTopicSlugs = new Set(CATEGORY_TOPICS.relationships.map((t) => t.slug));
const essayCount = articlesByCategory("relationships").length;
// Scripts whose topic belongs to the relationships registry (e.g. boundaries).
const scriptCount = SCRIPTS.filter((s) => relationshipTopicSlugs.has(s.topic)).length;
const caseCount = CASES.filter((c) => c.category === "relationships").length;

export const metadata: Metadata = {
  title: "Relationships — Relationships, With Clarity. | HerBecoming",
  description:
    "Understand connection, communication, and boundaries. Build meaningful relationships without losing yourself in the expectations of others.",
  alternates: { canonical: "https://herbecoming.app/relationships" },
};

export default function RelationshipsPage() {
  return (
    <ColumnLanding
      category="relationships"
      config={{
        hero: {
          eyebrowLeft: "Theme · Issue 08",
          eyebrowRight: "Relational Dynamics",
          titlePre: "Relationships,",
          titleAccent: "With Clarity.",
          subhead:
            "Understand connection, communication, and boundaries. Build meaningful relationships without losing yourself in the expectations of others.",
          primaryCta: { label: "Explore Essays", href: "#articles-grid" },
          secondaryCta: { label: "Communication Scripts", href: "/toolkit#scripts" },
          coverKey: "relationships-cover",
          plateCaption: "Archival Margin Notes",
          plateRef: "№ 14",
          quote: {
            text: "Clarity is never an act of aggression; it is the quietest form of devotion.",
            source: "Archival Margin Notes · № 14",
          },
        },
        stats: [
          { value: String(essayCount).padStart(2, "0"), label: "In-Depth Treatises" },
          { value: String(scriptCount).padStart(2, "0"), label: "Dialogue Scripts" },
          { value: String(caseCount).padStart(2, "0"), label: "Living Case Studies" },
        ],
        pillarEyebrow: "Core Thematic Pillars",
        pillarTitle: "Four Dimensions of Relational Inquiry",
        pillarNote:
          "Structured frameworks designed to replace reactive habits with conscious presence and rigorous emotional self-regard.",
        featuredSlug: "healthy-boundaries-in-love",
        featuredEyebrow: "Lead Monograph",
        featuredBadge: "Cover Essay",
        featuredLayout: "image-wide",
        gridEyebrow: "The Reading Room",
        gridTitle: "Latest Perspectives",
        gridNote:
          "Essays and field cases from the relationships archive — exchange, boundaries, and reading behavior, honestly observed.",
        featureCard: { kind: "insight", slug: "relationships-run-on-exchange" },
        caseSlugs: ["exiting-low-cost-holding", "no-contact-and-position"],
        spotlight: {
          eyebrow: "The Questions Beneath the Questions",
          title: "What This Column Refuses to Simplify",
          note:
            "Reading anxiety, the arithmetic of leaving, the deadline that was never yours, and the care that invoices — the relationship questions most advice reduces, taken whole.",
          articleSlugs: [
            "reading-between-the-lines",
            "the-sunk-cost-of-staying",
            "when-settling-down-is-an-instruction",
            "the-care-nobody-asked-for",
          ],
        },
        mentorCta: {
          eyebrow: "Intelligent Relational Reflection",
          title: "Working Through a Complex Relationship Question?",
          body:
            "Step into an unhurried, private conversation with A Mentor. Deconstruct interpersonal patterns, draft empathetic boundaries, and find clarity without judgment or simplistic advice.",
          chips: [
            "Navigating differing financial horizons",
            "Friendship drift after 30",
            "Fear of being misunderstood",
          ],
          buttonLabel: "Explore with A Mentor",
          note: "Completely Private & Archival-Grade",
        },
      }}
    />
  );
}
