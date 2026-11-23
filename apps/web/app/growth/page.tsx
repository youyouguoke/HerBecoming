import type { Metadata } from "next";
import { ColumnLanding } from "@/components/content/ColumnLanding";

export const metadata: Metadata = {
  title: "Growth & Inquiry — Understand Yourself. Grow on Your Own Terms. | HerBecoming",
  description:
    "Explore ideas about self-awareness, mindset, emotional wellbeing, and building a stronger inner foundation. A quiet space to unlearn prescribed milestones and cultivate psychological autonomy.",
  alternates: { canonical: "https://herbecoming.app/growth" },
};

export default function GrowthPage() {
  return (
    <ColumnLanding
      category="growth"
      config={{
        hero: {
          eyebrowLeft: "Personal Growth",
          eyebrowRight: "Inquiry & Self-Actualization",
          titlePre: "Understand Yourself.",
          titleAccent: "Grow on Your Own Terms.",
          subhead:
            "Explore ideas about self-awareness, mindset, emotional wellbeing, and building a stronger inner foundation. A quiet space to unlearn prescribed milestones and cultivate psychological autonomy.",
          primaryCta: { label: "Read Featured Lead", href: "#featured-lead" },
          secondaryCta: { label: "Daily Reflection Prompt", href: "#reflection-inquiry" },
          coverKey: "growth-cover",
          plateCaption: "Plate 01 — Stillness as Catalyst",
          plateRef: "Archival Series 24",
        },
        pillarEyebrow: "Pillars of Inquiry",
        pillarTitle: "Thematic Cartography",
        pillarNote:
          "Four distinct avenues of internal investigation, calibrated for clarity rather than urgency.",
        featuredSlug: "strong-vs-fragile-mindset",
        featuredEyebrow: "Selected Monograph",
        featuredBadge: "Cover Essay · Autumn Index",
        gridEyebrow: "The Reading Room",
        gridTitle: "Recent Inquiries & Essays",
        gridNote:
          "Longform inquiries from the growth archive — each preserving the mentor's viewpoint with editorial context.",
        featureCard: { kind: "case", slug: "reframing-a-weakness" },
        spotlight: {
          eyebrow: "The Inner Work, Named",
          title: "Questions Most Self-Improvement Skips",
          note:
            "Demystification, the explanation habit, energy as the real budget, and wanting what is actually yours — the interior questions particular to women's lives, asked without theater.",
          articleSlugs: [
            "a-grand-demystification",
            "the-over-explanation-habit",
            "energy-is-the-real-budget",
            "want-what-you-actually-want",
          ],
        },
        reflection: {
          articleSlug: "emotional-stability",
          badge: "Guided Inquiry",
          tag: "Inquiry Card · The Unburdening",
          intro:
            "Growth often begins with better questions. Unpack one layer of conditioned expectation before continuing your day.",
          privacyNote: "Private · Never sent to third parties",
          buttonLabel: "Read the Full Essay",
          linkLabel: "Explore the Reflective Toolkit",
          linkHref: "/toolkit",
        },
        toolkitRows: {
          eyebrow: "Practice & Application",
          title: "Growth Tools from the Archive",
          linkLabel: "View Full Interactive Toolkit",
          linkHref: "/toolkit",
          methodSlugs: [
            "twelve-shift-growth-plan",
            "rules-first-boundary-setting",
            "action-driven-decision",
          ],
        },
        mentorCta: {
          eyebrow: "Dialogic Exploration",
          title: "Need an objective partner for your growth inquiries?",
          body:
            "A Mentor draws from the full editorial archive of HerBecoming to offer deliberate, unhurried guidance on boundaries, career transitions, and emotional clarity.",
          buttonLabel: "Consult A Mentor",
        },
      }}
    />
  );
}
