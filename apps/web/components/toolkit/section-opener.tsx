import Link from "next/link";

/** PART opener — identical structure for every Toolkit section (digest §03.A.2–5). */
export function SectionOpener({
  part,
  eyebrow,
  title,
  description,
  aside,
  href,
}: {
  part: string;
  eyebrow: string;
  title: string;
  description: string;
  aside?: string;
  href?: string;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-outline-variant/50">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 font-label-caps text-label-caps uppercase tracking-[0.2em] text-primary pb-3">
          <span>{part}</span>
          <span className="w-6 h-px bg-primary/40" aria-hidden="true" />
          <span className="text-outline">{eyebrow}</span>
        </div>
        <h2 className="font-headline-md text-headline-md text-on-surface pb-3">{title}</h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
          {description}
        </p>
      </div>
      {(aside || href) && (
        <div className="md:text-right shrink-0">
          {href ? (
            <Link
              href={href}
              className="inline-block font-label-caps text-label-caps uppercase tracking-wider text-primary hover:underline underline-offset-4"
            >
              {aside}
            </Link>
          ) : (
            <span className="block font-label-caps text-label-caps uppercase tracking-wider text-outline">
              {aside}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export const SCRIPT_CATEGORY_COLORS: Record<string, { label: string; text: string }> = {
  "Expressing Needs": { label: "text-secondary border-secondary/50", text: "text-secondary" },
  "Setting Boundaries": { label: "text-primary border-primary/50", text: "text-primary" },
  "Saying No": { label: "text-tertiary border-tertiary/50", text: "text-tertiary" },
  "Difficult Conversations": { label: "text-on-surface border-on-surface/40", text: "text-on-surface" },
  "Workplace Communication": { label: "text-secondary border-secondary/50", text: "text-secondary" },
};

export const FRAMEWORK_COLOR_CYCLE = [
  { text: "text-primary", border: "border-l-primary" },
  { text: "text-secondary", border: "border-l-secondary" },
  { text: "text-tertiary", border: "border-l-tertiary" },
  { text: "text-on-surface", border: "border-l-on-surface/40" },
];
