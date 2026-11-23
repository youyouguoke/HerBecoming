import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "HerBecoming — AI Mentor for Career, Relationship & Life Decisions",
  description:
    "Talk through real decisions about work, relationships, and who you're becoming. HerBecoming is an AI mentor that helps you think clearly — not just chat.",
  alternates: {
    canonical: "https://herbecoming.app/",
  },
  openGraph: {
    title: "HerBecoming — AI Mentor for Career, Relationship & Life Decisions",
    description:
      "Talk through real decisions about work, relationships, and who you're becoming.",
    url: "https://herbecoming.app/",
    siteName: "HerBecoming",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://herbecoming.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "HerBecoming — AI mentor for career, relationship and life decisions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HerBecoming — AI Mentor for Career, Relationship & Life Decisions",
    description:
      "Talk through real decisions about work, relationships, and who you're becoming.",
    images: ["https://herbecoming.app/og-image.png"],
  },
};

const faqs = [
  {
    question: "Is HerBecoming a therapist?",
    answer:
      "No. HerBecoming is an AI mentor for reflection and decision-making, not mental health care. If you're in crisis, please reach out to a qualified professional or trusted support network.",
  },
  {
    question: "Can I use HerBecoming for free?",
    answer:
      "Yes. Every visitor gets 10 free questions each day, no sign-up required. Sign in with Google if you want to save conversations across sessions.",
  },
  {
    question: "How does HerBecoming remember what I've talked about?",
    answer:
      "When you sign in, your conversation history and decisions are saved so the mentor can follow the thread over time. Your data is only used to support your own reflection.",
  },
];

const topics = [
  { title: "Career", href: "/topics/career", description: "Navigate work, growth, and professional transitions." },
  { title: "Relationships", href: "/topics/relationships", description: "Think through communication, boundaries, and connection." },
  { title: "Self", href: "/topics/self", description: "Explore identity, confidence, and personal direction." },
  { title: "Life Decisions", href: "/topics/life-decisions", description: "Sit with uncertainty and weigh what matters." },
];

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "HerBecoming",
        url: "https://herbecoming.app",
        description: "An AI mentor for career, relationship, and life decisions.",
      },
      {
        "@type": "Organization",
        name: "HerBecoming",
        url: "https://herbecoming.app",
        logo: "https://herbecoming.app/logo-full.png",
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="flex flex-col flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero */}
      <section
        className="relative flex flex-col flex-1 bg-cover bg-center bg-no-repeat text-on-background min-h-[70vh] md:min-h-[75vh]"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-background/80" aria-hidden="true" />
        <div className="relative z-10 flex flex-col flex-1">
          <main className="flex-1 flex flex-col items-center justify-center px-margin-mobile md:px-0 text-center">
            <div className="w-full max-w-[640px] space-y-8 animate-slide-up">
              <h1 className="font-display text-4xl md:text-5xl text-primary leading-tight">
                What's on your mind?
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                A thoughtful AI mentor to help you navigate work, relationships, self-discovery, and life's biggest decisions.
              </p>
              <div className="pt-2">
                <Link
                  href="/chat"
                  className="inline-flex items-center gap-2 bg-primary text-on-primary px-8 py-4 rounded-full font-label-md text-label-md hover:bg-on-primary-fixed-variant transition-colors shadow-sm"
                >
                  Start Talking
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                </Link>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant/70">
                10 free questions every day. No sign-up required.
              </p>
            </div>
          </main>
        </div>
      </section>

      {/* What is HerBecoming */}
      <section className="bg-surface text-on-surface py-20 md:py-28">
        <div className="max-w-[680px] mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <h2 className="font-display text-headline-lg text-primary mb-5">What is HerBecoming?</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            HerBecoming is an AI mentor that helps you think through real decisions — about your
            career, relationships, and the choices that shape who you're becoming. Talk through
            what's on your mind, and get perspective grounded in structured insight rather than
            generic advice.
          </p>
        </div>
      </section>

      {/* Explore topics */}
      <section className="bg-background text-on-background py-20 md:py-28">
        <div className="max-w-[1140px] mx-auto px-margin-mobile md:px-margin-desktop">
          <h2 className="font-display text-headline-lg text-primary text-center mb-12">
            Explore topics
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {topics.map((topic) => (
              <Link
                key={topic.href}
                href={topic.href}
                className="group block p-6 bg-surface rounded-2xl border border-outline-variant/40 hover:border-outline hover:shadow-sm transition-all"
              >
                <h3 className="font-headline-md text-headline-md text-on-surface mb-2 group-hover:text-primary transition-colors">
                  {topic.title}
                </h3>
                <p className="font-body-md text-on-surface-variant">{topic.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface text-on-surface py-20 md:py-28">
        <div className="max-w-[720px] mx-auto px-margin-mobile md:px-margin-desktop">
          <h2 className="font-display text-headline-lg text-primary text-center mb-12">
            Frequently asked questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-background rounded-2xl border border-outline-variant/30 p-6 open:border-outline-variant"
              >
                <summary className="font-headline-sm text-headline-sm text-on-surface cursor-pointer list-none flex justify-between items-center">
                  <span>{faq.question}</span>
                  <span className="ml-4 text-on-surface-variant group-open:rotate-180 transition-transform">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <p className="font-body-md text-body-md text-on-surface-variant mt-4 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
