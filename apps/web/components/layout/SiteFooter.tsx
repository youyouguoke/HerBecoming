import Link from "next/link";

const EXPLORE = [
  { href: "/growth", label: "Growth & Inquiry" },
  { href: "/relationships", label: "Relationships" },
  { href: "/career", label: "Career & Purpose" },
  { href: "/toolkit", label: "Reflective Toolkit" },
];

const INTELLIGENCE = [
  { href: "/mentor", label: "A Mentor AI" },
  { href: "/about", label: "About HerBecoming" },
  { href: "/editorial-policy", label: "Editorial Standards" },
  { href: "/search", label: "Reading Indices" },
];

export function SiteFooter() {
  return (
    <footer className="w-full bg-surface border-t border-outline-variant pt-16 pb-12 text-on-surface">
      <div className="max-w-[1360px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-outline-variant">
          {/* Brand */}
          <div className="md:col-span-6 space-y-4">
            <h3 className="font-headline-sm text-headline-sm text-primary">HerBecoming</h3>
            <p className="font-subhead-lg text-subhead-lg italic text-on-surface-variant max-w-sm">
              Become more of yourself. Think clearly. Grow intentionally. Live on your terms.
            </p>
            <div className="pt-2 font-body-sm text-body-sm text-outline">
              © 2026 HerBecoming. All rights reserved.
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-3 space-y-3">
            <span className="block font-label-caps text-label-caps uppercase text-primary tracking-widest">
              Explore
            </span>
            <ul className="space-y-2 font-body-default text-body-default text-on-surface-variant">
              {EXPLORE.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-primary transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Intelligence */}
          <div className="md:col-span-3 space-y-3">
            <span className="block font-label-caps text-label-caps uppercase text-primary tracking-widest">
              Intelligence
            </span>
            <ul className="space-y-2 font-body-default text-body-default text-on-surface-variant">
              {INTELLIGENCE.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-primary transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body-sm text-body-sm text-outline">
          <div>Published for the self-actualizing mind.</div>
          <div className="flex items-center gap-6 font-label-ui text-label-ui">
            <Link href="/privacy" className="hover:text-on-surface transition-colors">
              Privacy & Terms
            </Link>
            <Link href="/contact" className="hover:text-on-surface transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
