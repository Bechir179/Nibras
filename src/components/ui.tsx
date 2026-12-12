import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${dark ? "text-teal" : "text-teal-dark"}`}>
      {children}
    </p>
  );
}

type ButtonProps = { href: string; children: ReactNode; variant?: "primary" | "secondary" | "ghostDark" };
export function ButtonLink({ href, children, variant = "primary" }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors";
  const styles = {
    primary: "bg-teal text-ink hover:bg-white",
    secondary: "border border-white/30 text-white hover:border-white hover:bg-white/5",
    ghostDark: "border border-navy/20 text-navy hover:border-navy hover:bg-mist",
  }[variant];
  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}

export function StatusBadge({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
        dark ? "bg-white/10 text-teal-soft" : "bg-teal-soft text-teal-dark"
      }`}
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full rounded-full bg-teal opacity-40" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
      </span>
      {children}
    </span>
  );
}

/** Dark page header used on inner pages */
export function PageHeader({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead: string }) {
  return (
    <header className="relative overflow-hidden bg-ink text-white">
      <div className="dot-grid absolute inset-0" aria-hidden="true" />
      <Beacon className="absolute -right-24 -top-24 h-80 w-80 opacity-60" />
      <Container className="relative py-20 sm:py-24">
        {eyebrow && <Eyebrow dark>{eyebrow}</Eyebrow>}
        <h1 className="rise mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">{title}</h1>
        <p className="rise rise-2 mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{lead}</p>
      </Container>
    </header>
  );
}

/** Concentric "lamp" rings: the Nibras motif */
export function Beacon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {[96, 72, 48].map((r, i) => (
        <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#14a3a3" strokeOpacity={0.18 + i * 0.12} />
      ))}
      <circle cx="100" cy="100" r="12" fill="#14a3a3" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-2.5 ${light ? "text-white" : "text-ink"}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill="none" stroke="#14a3a3" strokeOpacity=".35" strokeWidth="2" />
        <circle cx="16" cy="16" r="9" fill="none" stroke="#14a3a3" strokeOpacity=".65" strokeWidth="2" />
        <circle cx="16" cy="16" r="4" fill="#14a3a3" />
      </svg>
      <span className="font-serif text-xl font-semibold tracking-tight">Nibras</span>
    </span>
  );
}

export function SectionTitle({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-slate">{intro}</p>}
    </div>
  );
}

/** Simple line icons for the three areas */
export function AreaIcon({ area }: { area: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-teal" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-5 w-5">
        {area === "ai" && (
          <g {...common}>
            <path d="M3 17l5-5 4 3 6-8" />
            <circle cx="18" cy="7" r="2" />
            <path d="M3 21h18" />
          </g>
        )}
        {area === "software" && (
          <g {...common}>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M8 10l-2 2 2 2M16 10l2 2-2 2M13 9l-2 6" />
          </g>
        )}
        {area === "security" && (
          <g {...common}>
            <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
            <path d="M9 12l2 2 4-4" />
          </g>
        )}
      </svg>
    </span>
  );
}
