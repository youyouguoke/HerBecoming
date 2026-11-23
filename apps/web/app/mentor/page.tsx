import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "A Mentor — Your AI Growth Companion",
  description:
    "A Mentor is HerBecoming's reflective AI service: explore a question, untangle a situation, or consider your next step — grounded in the platform's editorial knowledge, clearly labeled as AI.",
  alternates: { canonical: "https://herbecoming.app/mentor" },
};

const SUGGESTED = [
  {
    topic: "Boundaries",
    q: "How can I set healthier boundaries without guilt?",
  },
  {
    topic: "Vocation",
    q: "I'm feeling stuck in my career. Where should I start?",
  },
  {
    topic: "Discernment",
    q: "How do I make a difficult decision with conflicting values?",
  },
  {
    topic: "Clarity",
    q: "How can I communicate what I really need?",
  },
];

const PRINCIPLES = [
  {
    title: "Grounded in the archive",
    desc: "A Mentor draws on HerBecoming's published essays, cases and frameworks — material edited under the four-question standard (original view, when it applies, limits and risks, a healthier practice) — and distinguishes platform knowledge from its own reasoning.",
  },
  {
    title: "You decide",
    desc: "It offers perspectives, approaches and questions to consider. It does not make decisions for you, and it avoids manipulative or pressuring advice.",
  },
  {
    title: "Clearly labeled AI",
    desc: "A Mentor is an AI service, never presented as an editor-reviewed article. High-risk situations — safety, violence, coercion, scams — are directed to safety-oriented resources.",
  },
  {
    title: "Private by default",
    desc: "Signed-in conversations are saved for your reflection. You can review and delete them at any time from My Growth.",
  },
];

export default function MentorPage() {
  return (
    <main className="w-full pt-20">
      <section className="relative max-w-[1280px] mx-auto px-6 md:px-12 pt-16 md:pt-24 pb-20">
        <div className="absolute top-10 right-10 w-[420px] h-[260px] bg-primary-fixed/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-3xl">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-primary mb-5 font-semibold">
            <span aria-hidden="true">✦</span>
            <span>Reflective Intelligence · An AI Service</span>
          </div>
          <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero tracking-tight text-on-surface mb-6">
            Let’s Think It Through.
          </h1>
          <p className="font-editorial italic text-xl md:text-2xl text-on-surface-variant leading-relaxed mb-4">
            Explore a question, untangle a situation, or consider your next step.
          </p>
          <p className="font-body-reading text-[17px] text-on-surface-variant leading-[30px] max-w-xl mb-12">
            A Mentor is HerBecoming’s intelligent companion — a place to think out loud with
            structure: understanding the situation, relevant perspectives, possible approaches,
            and questions worth sitting with.
          </p>
          <Link
            href="/chat"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded bg-primary text-white font-label-ui tracking-wide hover:bg-on-surface transition-colors"
          >
            Start a Conversation
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {/* Suggested questions */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
          {SUGGESTED.map((s) => (
            <Link
              key={s.topic}
              href={`/chat?q=${encodeURIComponent(s.q)}`}
              className="text-left p-5 rounded-lg bg-surface-container-lowest border border-outline-variant hover:border-primary/50 transition-colors group"
            >
              <span className="block text-[10px] tracking-[0.18em] uppercase text-outline mb-1.5">
                {s.topic}
              </span>
              <span className="font-body-sm font-medium text-[14px] text-on-surface leading-relaxed group-hover:text-primary transition-colors">
                {s.q}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="w-full border-t border-outline-variant bg-surface-container-low/40 py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-14">
            <span className="text-[11px] uppercase tracking-[0.24em] text-primary font-semibold block mb-2">
              How It Thinks
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              A companion, not an oracle
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="border-l-2 border-primary/40 pl-6">
                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">{p.title}</h3>
                <p className="text-[15px] text-on-surface-variant leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-14 pt-8 border-t border-outline-variant text-[13px] text-on-surface-variant leading-relaxed max-w-2xl">
            A Mentor provides reflective inquiry grounded in HerBecoming’s curated archives.
            Responses are generated to aid contemplation and should not replace licensed
            psychological, medical or legal counsel.
          </p>
        </div>
      </section>
    </main>
  );
}
