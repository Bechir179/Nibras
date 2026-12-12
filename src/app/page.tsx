import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { HeroGraphic } from "@/components/HeroGraphic";
import { ClosingCta } from "@/components/ClosingCta";
import { AreaIcon, ButtonLink, Container, Eyebrow, SectionTitle, StatusBadge } from "@/components/ui";

const t = getDictionary();

export default function HomePage() {
  const h = t.home;
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="dot-grid absolute inset-0" aria-hidden="true" />
        <Container className="relative grid items-center gap-14 py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28">
          <div>
            <Eyebrow dark>{h.eyebrow}</Eyebrow>
            <h1 className="rise mt-5 font-serif text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">{h.title}</h1>
            <p className="rise rise-2 mt-6 max-w-xl text-lg leading-relaxed text-white/75">{h.intro}</p>
            <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/what-we-do/">{h.ctaPrimary}</ButtonLink>
              <ButtonLink href="/contact/" variant="secondary">{h.ctaSecondary}</ButtonLink>
            </div>
          </div>
          <div className="rise rise-3">
            <HeroGraphic />
          </div>
        </Container>
      </section>

      {/* Areas */}
      <section className="py-20 sm:py-24" aria-labelledby="areas-title">
        <Container>
          <div id="areas-title">
            <SectionTitle eyebrow={t.nav.whatWeDo} title={h.areasTitle} intro={h.areasIntro} />
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.areas.map((a) => (
              <Link
                key={a.key}
                href={`/what-we-do/#${a.key}`}
                className="group rounded-2xl border border-line bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-teal/50 hover:shadow-lg hover:shadow-navy/5"
              >
                <AreaIcon area={a.key} />
                <h3 className="mt-5 font-serif text-xl font-semibold">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{a.short}</p>
                <span className="mt-5 inline-block text-sm font-semibold text-teal-dark group-hover:underline">Learn more →</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* First product */}
      <section className="bg-mist py-20 sm:py-24" aria-labelledby="product-title">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>{h.productEyebrow}</Eyebrow>
            <h2 id="product-title" className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">{h.productTitle}</h2>
            <div className="mt-4"><StatusBadge>{t.status.concept}</StatusBadge></div>
            <p className="mt-5 text-lg leading-relaxed text-slate">{h.productText}</p>
            <div className="mt-8"><ButtonLink href="/solutions/" variant="ghostDark">{h.productLink} →</ButtonLink></div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {t.solutions.features.map((f, i) => (
              <li key={f.title} className="rounded-xl bg-white p-6">
                <span className="font-serif text-sm font-semibold text-teal-dark">0{i + 1}</span>
                <h3 className="mt-2 font-semibold">{f.title}</h3>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Principles */}
      <section className="py-20 sm:py-24" aria-labelledby="principles-title">
        <Container>
          <h2 id="principles-title" className="font-serif text-3xl font-semibold sm:text-4xl">{h.principlesTitle}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {h.principles.map((p) => (
              <div key={p.title} className="border-t border-line pt-6">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{p.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ClosingCta title={h.closingTitle} text={h.closingText} cta={h.ctaSecondary} />
    </>
  );
}
