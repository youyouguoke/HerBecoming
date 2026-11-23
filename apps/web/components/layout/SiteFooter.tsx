"use client";

import Link from "next/link";
import { useState } from "react";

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
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="w-full bg-surface border-t border-outline-variant pt-16 pb-12 text-on-surface">
      <div className="max-w-[1360px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-outline-variant">
          {/* Brand */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-headline-sm text-headline-sm text-primary">HerBecoming</h3>
            <p className="font-subhead-lg text-subhead-lg italic text-on-surface-variant max-w-sm">
              Become more of yourself. Think clearly. Grow intentionally. Live on your terms.
            </p>
            <div className="pt-2 font-body-sm text-body-sm text-outline">
              © HerBecoming Journal. Printed and published digitally with archival intent.
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-2 space-y-3">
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
          <div className="md:col-span-2 space-y-3">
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

          {/* Newsletter */}
          <div className="md:col-span-4 space-y-4">
            <span className="block font-label-caps text-label-caps uppercase text-primary tracking-widest">
              The Weekly Letter
            </span>
            <p className="font-body-default text-body-default text-on-surface-variant">
              Delivered every Sunday dawn. Essays on intentionality, discipline, and emotional
              autonomy.
            </p>
            {subscribed ? (
              <p className="font-body-sm text-body-sm text-tertiary pt-1">
                You are on the list. The first letter arrives Sunday.
              </p>
            ) : (
              <form
                className="flex items-center gap-2 pt-1"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubscribed(true);
                }}
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Your email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="Your email address"
                  className="w-full bg-surface border border-outline-variant rounded px-3.5 py-2 font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white font-label-ui text-label-ui rounded hover:bg-on-surface transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body-sm text-body-sm text-outline">
          <div>Published for the self-actualizing mind.</div>
          <div className="flex items-center gap-6 font-label-ui text-label-ui">
            <span>Edition 2.0</span>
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
