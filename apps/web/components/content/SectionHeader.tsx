import Link from "next/link";
import type { ReactNode } from "react";

/** Shared editorial section header: eyebrow + serif H2 + optional right slot. */
export function SectionHeader({
  eyebrow,
  title,
  right,
}: {
  eyebrow: string;
  title: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-outline-variant gap-4">
      <div>
        <span className="text-[11px] uppercase tracking-[0.24em] text-primary font-semibold block mb-2">
          {eyebrow}
        </span>
        <h2 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-on-surface">
          {title}
        </h2>
      </div>
      {right}
    </div>
  );
}

/** Uppercase text link with hairline underline (primary editorial CTA pattern). */
export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 text-[12px] tracking-[0.18em] uppercase font-medium pb-1 border-b border-on-surface hover:border-primary hover:text-primary transition-colors ${className}`}
    >
      {children}
      <span className="text-[15px] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
        →
      </span>
    </Link>
  );
}
