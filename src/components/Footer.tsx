import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { Container, Logo } from "./ui";
import { SocialLinks } from "./SocialLinks";

const t = getDictionary();

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white/70">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{t.footer.tagline}</p>
          <p className="mt-3 text-sm">{siteConfig.city}</p>
          <div className="mt-5">
            <SocialLinks />
          </div>
        </div>
        <nav aria-label="Footer: company">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">{t.footer.company}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/about/">{t.nav.about}</Link></li>
            <li><Link className="hover:text-white" href="/approach/">{t.nav.approach}</Link></li>
            <li><Link className="hover:text-white" href="/contact/">{t.nav.contact}</Link></li>
          </ul>
        </nav>
        <nav aria-label="Footer: explore">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">{t.footer.explore}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/what-we-do/">{t.nav.whatWeDo}</Link></li>
            <li><Link className="hover:text-white" href="/solutions/">{t.nav.solutions}</Link></li>
          </ul>
        </nav>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs sm:flex-row sm:justify-between">
          <p>© {year} Nibras. {t.footer.rights}</p>
          <p className="text-white/50">{t.footer.stage}</p>
        </Container>
      </div>
    </footer>
  );
}
