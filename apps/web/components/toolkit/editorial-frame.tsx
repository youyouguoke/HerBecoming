import type { EditorialFrame } from "@/lib/content/types";

/** Unified editorial standard block for every Toolkit entry:
 *  original view / when it applies / limits & risks / a healthier practice. */

const SECTIONS: { key: keyof EditorialFrame; label: string; note: string }[] = [
  {
    key: "original",
    label: "The Archive's View",
    note: "原始观点 — presented faithfully, as the mentor archive's framing",
  },
  {
    key: "appliesWhen",
    label: "When This Applies",
    note: "适用场景 — where it has genuine reference value",
  },
  {
    key: "limits",
    label: "Limits & Risks",
    note: "局限与风险 — where it breaks, or is commonly misused",
  },
  {
    key: "healthierPractice",
    label: "A Healthier Practice",
    note: "更健康的实践 — an alternative that respects both parties' agency",
  },
];

export function EditorialFrameBlock({ frame }: { frame: EditorialFrame }) {
  return (
    <section className="pb-14">
      <div className="flex items-baseline justify-between gap-4 pb-2">
        <h2 className="font-headline-md text-headline-md text-on-surface">
          Editorial Reading
        </h2>
        <span className="font-label-caps text-label-caps uppercase tracking-wider text-outline hidden md:block">
          HerBecoming Standard
        </span>
      </div>
      <p className="font-body-sm text-body-sm text-on-surface-variant pb-8 max-w-2xl">
        Every piece in this Toolkit is published under one editorial standard:
        the source viewpoint is preserved, its scope is stated, its risks are
        named, and a healthier practice is offered. Read all four before using
        any blueprint.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SECTIONS.map((s, i) => (
          <div
            key={s.key}
            className={`border border-outline-variant/60 bg-surface-container-lowest p-7 ${
              i === 3 ? "md:border-primary/50" : ""
            }`}
          >
            <div className="flex items-baseline gap-3 pb-3">
              <span className="font-editorial text-[20px] text-primary/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-primary">
                  {s.label}
                </div>
                <div className="text-[11px] text-on-surface-variant/80 pt-1">
                  {s.note}
                </div>
              </div>
            </div>
            <p className="font-body-default text-body-default leading-relaxed text-on-surface">
              {frame[s.key]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
