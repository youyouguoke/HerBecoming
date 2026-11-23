"use client";

import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { useI18n } from "@/components/providers/I18nProvider";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/topics", label: "Topics" },
  { href: "/memory", label: "Memory" },
  { href: "/journal", label: "Journal" },
  { href: "/privacy", labelKey: "footer.privacy" },
  { href: "/terms", labelKey: "footer.terms" },
];

export function Footer() {
  const { t } = useI18n();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-surface text-on-surface border-t border-outline-variant/20">
      <div className="max-w-[1140px] mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <Logo variant="footer" />
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed max-w-[340px]">
              An AI mentor for career, relationship, and life decisions. Think clearly, one conversation at a time.
            </p>
            <a
              href="mailto:hello@herbecoming.app"
              className="font-body-md text-body-md text-primary hover:opacity-80 transition-opacity w-fit"
            >
              hello@herbecoming.app
            </a>
          </div>

          {/* Links */}
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="font-label-sm text-label-sm text-on-surface-variant/60 uppercase tracking-wider mb-4">
              Product
            </h3>
            <nav className="flex flex-col gap-3">
              {footerLinks.slice(0, 4).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-body-md text-body-md text-on-surface hover:text-primary transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-label-sm text-label-sm text-on-surface-variant/60 uppercase tracking-wider mb-4">
              Legal
            </h3>
            <nav className="flex flex-col gap-3">
              {footerLinks.slice(4).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-body-md text-body-md text-on-surface hover:text-primary transition-colors w-fit"
                >
                  {link.labelKey ? t(link.labelKey) : link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-label-sm text-label-sm text-on-surface-variant/60">
            &copy; {currentYear} HerBecoming. All rights reserved.
          </p>
          <p className="font-label-sm text-label-sm text-on-surface-variant/60">
            Made for people navigating big decisions.
          </p>
        </div>
      </div>
    </footer>
  );
}
