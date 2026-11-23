import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms governing use of HerBecoming: content copyright and permitted use, community rules, the AI companion's disclaimer, accounts, service limits, and liability.",
  alternates: { canonical: "https://herbecoming.app/terms" },
};

const LAST_UPDATED = "November 23, 2026";

const SECTIONS: { h: string; ps: string[] }[] = [
  {
    h: "1. The service",
    ps: [
      "HerBecoming operates a knowledge magazine — articles, essays, case analyses, conversation scripts, thinking frameworks, and quotations — together with an AI companion service called A Mentor (the “Services”). These Terms govern your use of the Services. By using the site you accept them; if you do not accept them, please do not use the Services.",
    ],
  },
  {
    h: "2. Content copyright and permitted use",
    ps: [
      "All editorial content on HerBecoming — text, design, illustrations, and the selection and arrangement of material — is the property of HerBecoming and is protected by copyright law. Short quotations with clear attribution and a link are welcome. Reproducing full articles, republishing the case library or script collection, or systematically scraping the site requires our prior written consent.",
      "Conversation scripts may be used privately in your own life — that is what they are for. Selling them, bundling them into a competing product, or presenting them as your own material is not permitted.",
    ],
  },
  {
    h: "3. What the content is — and is not",
    ps: [
      "The editorial content is general information and reflection material for adults. It is not professional advice. Nothing published on HerBecoming — including cases, scripts, and frameworks — is a substitute for advice from a qualified professional who knows your situation: medical, psychological, legal, or financial. Where a matter involves your safety, the safety of others, or the law, consult the appropriate professional or authority first.",
      "Cases are de-identified editorial analyses distilled from a private archive's documented patterns; they are directional observations, not verified outcomes, and are labeled as individual case analysis rather than universal pattern. The editorial standard governing all content is published on the Editorial Standards page.",
    ],
  },
  {
    h: "4. A Mentor: AI service disclaimer",
    ps: [
      "A Mentor is an artificial-intelligence service, clearly labeled as such, and is provided “as is” and “as available.” AI responses are generated in real time, may be wrong, incomplete, or inapplicable to your situation, and do not constitute professional advice of any kind. HerBecoming is not liable for decisions made, or not made, in reliance on AI output.",
      "You agree not to use A Mentor to generate unlawful, harmful, harassing, or deceptive content, not to attempt to extract or probe its underlying instructions or systems, and not to present its output as human editorial content. HerBecoming may moderate, limit, or suspend the AI service to protect users, the platform, or third parties, and may direct high-risk conversations to safety-oriented resources.",
    ],
  },
  {
    h: "5. Accounts and acceptable use",
    ps: [
      "You are responsible for what happens under your account and for keeping your sign-in credentials confidential. You agree not to misuse the Services: no scraping at scale, no attempts to breach or probe the systems, no uploading of malicious code, no interference with other users, and no use of the Services to harm, deceive, or harass anyone.",
      "HerBecoming may suspend or terminate access for conduct that violates these Terms, creates risk for others, or damages the Services, with or without notice where reasonably required.",
    ],
  },
  {
    h: "6. Service changes and availability",
    ps: [
      "We may add, change, or discontinue features of the Services as the publication evolves; we will not materially reduce what you have paid for, because the magazine is free and the AI companion's core access carries no charge. The Services are provided without uptime guarantees; maintenance, hosting, or provider outages may interrupt access.",
    ],
  },
  {
    h: "7. Intellectual property claims",
    ps: [
      "If you believe material on the site infringes your copyright, contact us with the details and the location of the material. We review substantive notices and remove or adjust material where a claim is well-founded — the same mechanism as our editorial corrections process.",
    ],
  },
  {
    h: "8. Limitation of liability",
    ps: [
      "To the maximum extent permitted by law, HerBecoming shall not be liable for indirect, incidental, special, consequential, or punitive damages — including lost profits, lost data, or loss of goodwill — arising from your use of, or inability to use, the Services. Where liability cannot be excluded, it is limited to the greater of the amount you have paid us in the twelve months preceding the claim (zero for the free Services) or the minimum amount required by applicable law. Nothing in these Terms excludes liability that cannot be excluded by law, including liability for personal injury caused by negligence or for fraud.",
    ],
  },
  {
    h: "9. Governing law and changes",
    ps: [
      "These Terms are governed by the laws of the jurisdiction in which HerBecoming operates, without regard to conflict-of-law rules. We may update these Terms as the Services evolve; the date above reflects the latest revision, and continued use after a change constitutes acceptance.",
    ],
  },
  {
    h: "10. Contact",
    ps: [
      "Questions about these Terms can be sent through the contact page.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="w-full pt-20">
      <article className="max-w-[780px] mx-auto px-6 md:px-12 pt-16 md:pt-20 pb-24">
        <div className="text-[11px] uppercase tracking-[0.24em] text-primary font-semibold mb-4">
          Legal
        </div>
        <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero tracking-tight text-on-surface mb-4">
          Terms of Use
        </h1>
        <p className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-on-surface-variant mb-14">
          Last updated: {LAST_UPDATED}
        </p>
        <div className="space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.h} className="border-l-2 border-primary/40 pl-6">
              <h2 className="font-headline-sm text-headline-sm text-on-surface mb-3">{s.h}</h2>
              {s.ps.map((p, i) => (
                <p key={i} className="font-body-reading text-[17px] leading-[1.8] text-on-surface mb-3 last:mb-0">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
        <div className="mt-16 pt-8 border-t border-outline-variant flex flex-wrap gap-x-8 gap-y-3 font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
          <Link href="/about" className="hover:text-primary transition-colors">About</Link>
          <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
        </div>
      </article>
    </main>
  );
}
