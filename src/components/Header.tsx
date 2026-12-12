"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getDictionary } from "@/lib/i18n";
import { Container, Logo } from "./ui";

const t = getDictionary();
export const navItems = [
  { href: "/about/", label: t.nav.about },
  { href: "/what-we-do/", label: t.nav.whatWeDo },
  { href: "/solutions/", label: t.nav.solutions },
  { href: "/approach/", label: t.nav.approach },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => pathname === href || pathname === href.replace(/\/$/, "");

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-ink">
        {t.nav.skip}
      </a>
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" aria-label="Nibras home">
          <Logo light />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`text-sm transition-colors ${isActive(item.href) ? "text-teal" : "text-white/75 hover:text-white"}`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact/" className="rounded-full bg-teal px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-white">
            {t.nav.contact}
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? t.nav.close : t.nav.menu}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </Container>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/10 bg-ink md:hidden">
          <Container className="flex flex-col py-4">
            {[...navItems, { href: "/contact/", label: t.nav.contact }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`border-b border-white/5 py-3 text-base ${isActive(item.href) ? "text-teal" : "text-white/85"}`}
              >
                {item.label}
              </Link>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
