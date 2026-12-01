import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About HerBecoming",
  description:
    "HerBecoming is a knowledge magazine for women's growth: longform essays, conversation scripts, real-life cases, and thinking frameworks — edited under a published editorial standard, with A Mentor as an auxiliary AI companion.",
  alternates: { canonical: "https://herbecoming.app/about" },
};

const SECTIONS = [
  {
    h: "What HerBecoming is",
    p: "HerBecoming is a knowledge magazine and practice platform for women's growth. It publishes longform essays across three columns — Growth & Inquiry, Relationships, and Career & Purpose — alongside a Toolkit of conversation scripts, case analyses, thinking frameworks, and preserved quotations. Everything is written or edited in English, under a published editorial standard, and free to read.",
  },
  {
    h: "What it is not",
    p: "HerBecoming is not a therapy service, not a coaching program, and not a feed engineered to keep you scrolling. It does not sell courses, and does not present any single worldview — its own or its source material's — as a law to live by. The site is supported by third-party advertising, kept clearly separate from the editorial layer.",
  },
  {
    h: "Where the content comes from",
    p: "The first content batch is distilled from a private mentor archive — a body of teaching on cognition, relationships, career, and communication — and is preserved with attribution. Where the archive states strong claims, the editorial layer contextualizes them: every Toolkit entry carries the source's original view, the situations where it applies, its limits and risks, and a healthier practice. Editorial-original essays are marked as such. Nothing on the platform is fabricated data, invented research, or unattributed quotation.",
  },
  {
    h: "The editorial position",
    p: "Three principles govern all content. First, distinguish verifiable fact, the source's experiential opinion, and the editorial board's interpretation — and label each. Second, do not reduce relationships wholly to exchange logic or power positions. Third, never package manipulation, testing, or cold-withdrawal tactics as standard methods for healthy relationships. The full standard is published on the Editorial Standards page and applies to every entry, including the AI companion's grounding material.",
  },
  {
    h: "A Mentor, in its place",
    p: "A Mentor is an AI companion — a labeled service, never disguised as an editor-reviewed article. It draws on the platform's published essays, cases, and frameworks and offers perspectives, questions, and approaches. It makes no decisions for you, avoids manipulative or pressuring advice, and is directed away from its own answers in high-risk situations (safety, violence, coercion, scams), which are routed to safety-oriented resources. It is the auxiliary of the magazine, not its substitute: the reading comes first.",
  },
  {
    h: "How the platform is built",
    p: "The site is a fast, static publication hosted on Cloudflare Pages. Your bookmarks and reading history are stored in your own browser, not on our servers. Signed-in conversation history with A Mentor is stored so you can review and delete it. We run Plausible Analytics, a privacy-friendly, cookie-less measurement tool that collects no personal data and follows no users across sites. The details are in the Privacy Policy.",
  },
];

export default function AboutPage() {
  return (
    <main className="w-full pt-20">
      <article className="max-w-[780px] mx-auto px-6 md:px-12 pt-16 md:pt-20 pb-24">
        <div className="text-[11px] uppercase tracking-[0.24em] text-primary font-semibold mb-4">
          About
        </div>
        <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero tracking-tight text-on-surface mb-6">
          About HerBecoming
        </h1>
        <p className="font-editorial italic text-xl text-on-surface-variant leading-relaxed mb-14">
          A knowledge magazine for women who would rather understand their
          lives than be handed scripts for them.
        </p>
        <div className="space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.h} className="border-l-2 border-primary/40 pl-6">
              <h2 className="font-headline-sm text-headline-sm text-on-surface mb-3">{s.h}</h2>
              <p className="font-body-reading text-[17px] leading-[1.8] text-on-surface">{s.p}</p>
            </section>
          ))}
        </div>
        <div className="mt-16 pt-8 border-t border-outline-variant flex flex-wrap gap-x-8 gap-y-3 font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
          <Link href="/editorial-policy" className="hover:text-primary transition-colors">Editorial Standards</Link>
          <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-primary transition-colors">Terms of Use</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
        </div>
      </article>
    </main>
  );
}
