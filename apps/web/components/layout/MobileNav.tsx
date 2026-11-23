"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useSession, signIn, signOut } from "next-auth/react";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/growth", label: "Growth" },
  { href: "/relationships", label: "Relationships" },
  { href: "/career", label: "Career" },
  { href: "/toolkit", label: "Toolkit" },
];

/** Drawer navigation for mobile / tablet (Spec §4.0, §6.2). */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";

  // ESC to close + lock body scroll while open
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", onKey);
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  // Close drawer on route change
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="lg:hidden">
      <button
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="p-1.5 text-on-surface-variant hover:text-primary transition-colors"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h10" />
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Site menu">
          {/* Scrim */}
          <div
            className="absolute inset-0 bg-inverse-surface/30"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          {/* Panel */}
          <div className="absolute top-0 right-0 h-full w-[300px] max-w-[85vw] bg-surface shadow-veil border-l border-outline-variant flex flex-col animate-slide-in">
            <div className="h-20 px-6 flex items-center justify-between border-b border-outline-variant">
              <span className="font-headline-sm text-headline-sm text-on-surface">HerBecoming</span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="p-1.5 text-on-surface-variant hover:text-primary transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-1" aria-label="Mobile">
              {NAV.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={
                      active
                        ? "px-3 py-3 font-headline-sm text-headline-sm text-primary"
                        : "px-3 py-3 font-headline-sm text-headline-sm text-on-surface hover:text-primary transition-colors"
                    }
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="my-4 border-t border-outline-variant" />
              <Link
                href="/mentor"
                className="mx-3 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full font-label-caps text-[10px] uppercase tracking-widest bg-primary text-white"
              >
                Ask A Mentor
              </Link>
              <Link
                href="/search"
                className="px-3 py-3 font-body-default text-body-default text-on-surface-variant hover:text-primary transition-colors"
              >
                Search
              </Link>
              {isAuthenticated ? (
                <>
                  <Link
                    href="/my-growth"
                    className="px-3 py-3 font-body-default text-body-default text-on-surface-variant hover:text-primary transition-colors"
                  >
                    My Growth
                  </Link>
                  <button
                    onClick={() => signOut()}
                    className="text-left px-3 py-3 font-body-default text-body-default text-on-surface-variant hover:text-primary transition-colors"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <button
                  onClick={() => signIn("google")}
                  className="text-left px-3 py-3 font-body-default text-body-default text-on-surface-variant hover:text-primary transition-colors"
                >
                  Sign in
                </button>
              )}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
