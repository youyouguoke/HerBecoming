import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Editorial Standards",
  description:
    "How HerBecoming handles source material: attribution, contextualization of absolute claims, de-identified cases, and the boundary between editorial content and AI output.",
  alternates: { canonical: "https://herbecoming.app/editorial-policy" },
};

const SECTIONS = [
  {
    h: "Source material",
    p: "HerBecoming's first content batch is distilled from a private mentor archive — a body of teaching on cognition, relationships, career and communication. We preserve the original observations and mark their origin. The archive is a starting point, not the final editorial word.",
  },
  {
    h: "The four-question standard",
    p: "Every practical entry in the Toolkit — conversation scripts, case analyses, and thinking frameworks — is published under one editorial standard with four labeled parts: the archive's original view, faithfully presented and attributed; the situations where it genuinely applies; its limits and the ways it is commonly misused; and a healthier practice that respects both parties' agency. Entries that cannot carry all four parts are not published in the Toolkit. Quotes are preserved verbatim with attribution and read under the same four questions.",
  },
  {
    h: "Context over absolutes",
    p: "Source material sometimes states strong claims (for example, that relationships run on exchange). We present such views honestly, then add the editorial perspective: real relationships vary in their mix of emotion, duty and resources, and no single logic explains all of them. Absolute claims are contextualized, not amplified.",
  },
  {
    h: "Facts, opinions, experience",
    p: "We distinguish verifiable facts, the source's opinions, and case observations. Method-style content states the situations it applies to. Advice that touches marriage, money, law or mental health carries explicit boundaries, and safety always outranks rhetoric.",
  },
  {
    h: "De-identified cases",
    p: "Every case is anonymized and framed as individual analysis — never as a universal pattern or verified fact. Names and identifying details are removed or altered beyond recognition.",
  },
  {
    h: "No manipulation playbook",
    p: "Material about persuasion or relationship dynamics is presented so readers understand these dynamics — not so they can coerce, deceive or control. Where the source describes manipulative tactics, we say plainly what they are and why honest communication serves better by default.",
  },
  {
    h: "AI is labeled",
    p: "A Mentor is an AI service and is never disguised as an editor-reviewed article. AI responses may cite platform knowledge, but they are generated — the label stays visible wherever they appear.",
  },
  {
    h: "Sourcing and citation",
    p: "Every piece of content carries a source note naming the section of the source archive it is distilled from. Quotations from the source document are verbatim — checked against the original before publication — and translations are glossed, not paraphrased away. Where the editorial board adds original analysis beyond the source, the piece is marked as editorial original. No data, studies, statistics, or quotations are fabricated; where a claim cannot be confirmed, it is either omitted or explicitly marked as unverified experience.",
  },
  {
    h: "The review process",
    p: "Each entry passes through a fixed pipeline: distillation from the named source section; a structural edit for accuracy against that source; a compliance pass against the three editorial principles and the four-question standard; and a technical verification (references resolve, claims that cite the source match it). Entries that fail any pass are revised or declined. Toolkit material that cannot carry all four parts of the standard is not published in the Toolkit.",
  },
  {
    h: "AI-assisted writing",
    p: "AI tools assist the editorial workflow — drafting variants, checking consistency, and validating that every cross-reference resolves — but they do not set editorial positions and are never the attributed author of an article. A Mentor, the AI companion, is a separate labeled service: its responses are generated in real time, are not editor-reviewed, and are never mixed into the editorial layer without disclosure.",
  },
  {
    h: "Cases: what they are, and what they are not",
    p: "Every case in the library is an editorial analysis distilled from the case patterns documented in the mentor archive — not a first-person interview, not an independently verified research study, and not a report of a documented, verifiable individual. Names and identifying details are removed or altered beyond recognition. Outcomes are directional observations the archive reports across its case patterns, and each case states this on the page. Cases are published as individual case analysis — never as universal patterns — and are written so the reader can apply the reasoning to her own situation rather than copy a reported outcome.",
  },
  {
    h: "Corrections and updates",
    p: "Errors are corrected in the open: a substantive correction updates the page and is noted; the correction channel is the contact page, and intellectual-property claims follow the same route as content corrections. Content is re-reviewed when the source material is revised or when a reader's correction is sustained. Individual lines that no longer meet the standard are revised or removed rather than left standing on traffic.",
  },
];

export default function EditorialPolicyPage() {
  return (
    <main className="w-full pt-20">
      <article className="max-w-[780px] mx-auto px-6 md:px-12 pt-16 md:pt-20 pb-24">
        <div className="text-[11px] uppercase tracking-[0.24em] text-primary font-semibold mb-4">
          Editorial Standards
        </div>
        <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero tracking-tight text-on-surface mb-6">
          How we handle the source material
        </h1>
        <p className="font-editorial italic text-xl text-on-surface-variant leading-relaxed mb-14">
          Keep the valuable real-world observation. Never sacrifice the reader's autonomy,
          dignity, or safety.
        </p>
        <div className="space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.h} className="border-l-2 border-primary/40 pl-6">
              <h2 className="font-headline-sm text-headline-sm text-on-surface mb-3">{s.h}</h2>
              <p className="font-body-reading text-[17px] leading-[1.8] text-on-surface">{s.p}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
