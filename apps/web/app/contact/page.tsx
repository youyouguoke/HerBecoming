import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach the HerBecoming editorial desk — corrections, feedback, and questions about the archive.",
  alternates: { canonical: "https://herbecoming.app/contact" },
};

export default function ContactPage() {
  return (
    <main className="w-full pt-20">
      <section className="max-w-[780px] mx-auto px-6 md:px-12 pt-16 md:pt-20 pb-24">
        <div className="text-[11px] uppercase tracking-[0.24em] text-primary font-semibold mb-4">
          Contact
        </div>
        <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero tracking-tight text-on-surface mb-6">
          Write to the editorial desk
        </h1>
        <p className="font-editorial italic text-xl text-on-surface-variant leading-relaxed mb-12">
          Corrections, source questions, feedback on the archive — we read everything.
        </p>
        <div className="space-y-8">
          <div className="border-l-2 border-primary/40 pl-6">
            <h2 className="font-headline-sm text-headline-sm text-on-surface mb-2">Editorial & corrections</h2>
            <p className="font-body-reading text-[16px] leading-[1.8] text-on-surface">
              For substantive corrections, attribution questions, or concerns about any piece of
              content — use the feedback widget at the edge of any page, or write to the team
              behind this edition via the site owner's usual channel.
            </p>
          </div>
          <div className="border-l-2 border-secondary/40 pl-6">
            <h2 className="font-headline-sm text-headline-sm text-on-surface mb-2">Privacy & data</h2>
            <p className="font-body-reading text-[16px] leading-[1.8] text-on-surface">
              Questions about your data, conversation history or deletion requests are handled
              under the principles in our <a href="/privacy" className="text-primary border-b border-primary/40 hover:border-primary transition-colors">privacy policy</a>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
