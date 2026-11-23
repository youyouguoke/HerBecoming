import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How HerBecoming handles data across reading, search, bookmarks, accounts, and the AI companion: what is collected, where it lives, how long it is kept, and the rights you have over it.",
  alternates: { canonical: "https://herbecoming.app/privacy" },
};

const LAST_UPDATED = "November 23, 2026";

const SECTIONS: { h: string; ps: string[] }[] = [
  {
    h: "1. What HerBecoming is",
    ps: [
      "HerBecoming is a knowledge magazine (articles, cases, scripts, frameworks) plus an AI companion service (“A Mentor”). This policy describes how data is handled across all of these: reading, search, saved items, accounts, email where offered, and AI conversations. The short version: we collect as little as we can, we never sell personal data, and most of what the site remembers lives in your own browser.",
    ],
  },
  {
    h: "2. What we do not do",
    ps: [
      "We do not sell or rent personal data. We do not run third-party advertising, so there are no ad pixels following you around the internet. We do not use your AI conversations to train shared models. We do not send email you did not ask for.",
    ],
  },
  {
    h: "3. Reading, search, and saved items — stored in your browser",
    ps: [
      "Bookmarks and reading history (My Growth) are stored in your browser's local storage, on your device. They are not transmitted to us, are not tied to an account unless you are signed in, and you can clear them at any time by clearing your browser data for the site. Site search runs entirely in your browser over the published content index — your search terms are not logged or sent anywhere.",
    ],
  },
  {
    h: "4. Accounts",
    ps: [
      "An account (via email or an OAuth provider such as Google) is used to sign in to A Mentor so your conversation history can be saved for your review. We store the identifiers needed to authenticate you and the content you choose to keep. You can delete individual conversations or your entire history from My Growth, and you can delete your account by contacting us — deletion removes your conversations and authentication records.",
    ],
  },
  {
    h: "5. Email subscriptions",
    ps: [
      "Where an email subscription is offered, we process the address you provide solely to send the requested publication. We do not share subscriber lists, we include an unsubscribe link in every message, and unsubscribing removes your address from the sending list promptly. Transactional email (for example, sign-in confirmations) is sent only as needed to operate your account.",
    ],
  },
  {
    h: "6. A Mentor (AI conversations)",
    ps: [
      "When you converse with A Mentor, your messages are sent to an AI model provider so a response can be generated. Conversations of signed-in users are stored on our servers so you can review, continue, or delete them; guest sessions are processed transiently and not linked to you. Feedback you submit on a response is stored with the conversation it refers to.",
      "Please do not enter sensitive personal data, health details, financial credentials, or other people's private information into the chat. The service is a reflective companion, not a confidential professional channel, and high-risk situations (safety, violence, coercion, scams, medical or legal matters) should be directed to qualified professionals and safety resources rather than to the AI.",
    ],
  },
  {
    h: "7. Analytics and logs",
    ps: [
      "We measure aggregate traffic with Plausible Analytics, a privacy-friendly service that uses no cookies, collects no personal data, tracks no users across sites, and reports only page-level aggregates (pages viewed, rough geography at country level, device type).",
      "Like virtually all hosting providers, Cloudflare (our hosting and security layer) processes technical request data — IP address, browser type, pages requested — to serve the site and defend it against abuse. These server logs are retained for a limited operational window and are not used for profiling.",
    ],
  },
  {
    h: "8. Cookies",
    ps: [
      "The site itself sets no advertising or tracking cookies. A signed-in session uses an essential authentication cookie; Plausible uses none at all. If email or sign-in via an external provider is used, that provider may set its own cookies under its own policy.",
    ],
  },
  {
    h: "9. Data retention",
    ps: [
      "Conversation history and saved items persist until you delete them. Analytics aggregates are retained by the analytics provider under its short retention window. Server logs are retained for a limited operational period. When you delete your account or request deletion, your conversations and authentication records are removed; residual copies in routine backups age out within the backup cycle.",
    ],
  },
  {
    h: "10. Your rights",
    ps: [
      "Depending on where you live (including under GDPR, UK GDPR, and similar laws), you may have the right to access, correct, export, or delete your personal data, and to object to or restrict certain processing. Because most site data is stored in your own browser, you can exercise much of this directly. For anything held on our servers — conversation history, account records — contact us and we will respond within the period required by applicable law.",
    ],
  },
  {
    h: "11. Children",
    ps: [
      "HerBecoming is intended for adults. It is not directed at children under 16, and we do not knowingly collect personal data from children.",
    ],
  },
  {
    h: "12. Changes and contact",
    ps: [
      "If we materially change this policy, we will note the update on this page with a new revision date. Questions, requests, or complaints about data handling can be sent through the contact page; you also have the right to lodge a complaint with your local supervisory authority.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="w-full pt-20">
      <article className="max-w-[780px] mx-auto px-6 md:px-12 pt-16 md:pt-20 pb-24">
        <div className="text-[11px] uppercase tracking-[0.24em] text-primary font-semibold mb-4">
          Legal
        </div>
        <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero tracking-tight text-on-surface mb-4">
          Privacy Policy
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
          <Link href="/terms" className="hover:text-primary transition-colors">Terms of Use</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
        </div>
      </article>
    </main>
  );
}
