"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import { MobileNav } from "@/components/layout/MobileNav";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/growth", label: "Growth" },
  { href: "/relationships", label: "Relationships" },
  { href: "/career", label: "Career" },
  { href: "/toolkit", label: "Toolkit" },
];

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.8-3.8" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2c.55 4.73 3.27 7.45 8 8-4.73.55-7.45 3.27-8 8-.55-4.73-3.27-7.45-8-8 4.73-.55 7.45-3.27 8-8Z" />
    </svg>
  );
}

export function SiteHeader() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isAuthenticated = status === "authenticated";
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [menuOpen]);

  // Reading progress (ochre accent line under the header)
  useEffect(() => {
    const bar = document.getElementById("reading-progress");
    if (!bar) return;
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      bar.style.width = `${pct}%`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-md border-b border-outline-variant">
        <div className="h-20 max-w-[1360px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logotype */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-3 group">
              <span className="font-headline-md text-headline-md tracking-tight text-on-surface group-hover:text-primary transition-colors">
                HerBecoming
              </span>
              <span className="hidden sm:inline-block font-label-caps text-label-caps uppercase text-on-surface-variant tracking-widest pt-1 border-l border-outline-variant pl-3">
                Edition 2.0
              </span>
            </Link>
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center space-x-9 h-full" aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={
                  isActive(item.href)
                    ? "h-full inline-flex items-center transition-colors text-primary border-b-2 border-primary font-medium tracking-wider uppercase text-[11px]"
                    : "h-full inline-flex items-center font-label-ui text-label-ui text-on-surface-variant hover:text-primary transition-colors tracking-wider uppercase text-[11px]"
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-5">
            <Link
              href="/search"
              aria-label="Search Articles"
              className="p-1.5 text-on-surface-variant hover:text-primary transition-colors"
            >
              <SearchIcon />
            </Link>
            <Link
              href="/mentor"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label-caps text-[10px] uppercase bg-surface-container border border-outline-variant text-primary hover:border-primary transition-all tracking-widest"
            >
              <SparkleIcon />
              <span>A Mentor</span>
            </Link>

            {/* User menu */}
            {isAuthenticated ? (
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  className="relative inline-block rounded-full ring-1 ring-outline-variant hover:ring-primary transition-all"
                >
                  {session.user?.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={session.user.image}
                      alt="Profile"
                      className="w-8 h-8 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="w-8 h-8 rounded-full bg-primary text-white inline-flex items-center justify-center font-label-ui text-label-ui uppercase">
                      {(session.user?.name || "H").slice(0, 1)}
                    </span>
                  )}
                </button>
                {menuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-52 bg-surface-container-lowest border border-outline-variant shadow-veil rounded-lg py-2 z-50"
                  >
                    <div className="px-4 py-2 border-b border-outline-variant">
                      <div className="font-label-ui text-label-ui text-on-surface truncate">
                        {session.user?.name}
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant truncate">
                        {session.user?.email}
                      </div>
                    </div>
                    <Link
                      href="/my-growth"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 font-body-default text-body-default text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors"
                    >
                      My Growth
                    </Link>
                    <Link
                      href="/journal"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 font-body-default text-body-default text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors"
                    >
                      Journal
                    </Link>
                    <button
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false);
                        signOut();
                      }}
                      className="w-full text-left px-4 py-2 font-body-default text-body-default text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors"
                    >
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => signIn("google")}
                className="font-label-ui text-label-ui uppercase tracking-wider text-on-surface-variant hover:text-primary transition-colors"
              >
                Sign in
              </button>
            )}

            {/* Mobile hamburger */}
            <MobileNav />
          </div>
        </div>

        {/* Reading progress — ochre accent line (Spec §4.0 / DESIGN.md "Reading progress") */}
        <div
          id="reading-progress"
          className="absolute bottom-[-1px] left-0 h-[2px] bg-secondary w-0 transition-[width] duration-150"
          aria-hidden="true"
        />
      </header>
    </>
  );
}
