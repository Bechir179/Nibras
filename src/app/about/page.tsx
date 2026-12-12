import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { ClosingCta } from "@/components/ClosingCta";
import { Container, PageHeader, SectionTitle } from "@/components/ui";

const t = getDictionary();
const a = t.about;

export const metadata: Metadata = {
  title: "About",
  description: "Nibras is an early-stage AI, software and cybersecurity company from Nouakchott, Mauritania. Our mission, vision and values.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow={t.nav.about} title={a.title} lead={a.lead} />

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <h2 className="font-serif text-3xl font-semibold">{a.introTitle}</h2>
          <div className="space-y-5 text-lg leading-relaxed text-slate">
            {a.intro.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container className="grid gap-6 md:grid-cols-2">
          {[[a.missionTitle, a.mission], [a.visionTitle, a.vision]].map(([title, text]) => (
            <div key={title} className="rounded-2xl bg-white p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">{title}</p>
              <p className="mt-4 font-serif text-2xl leading-snug text-ink">{text}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionTitle title={a.valuesTitle} />
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v, i) => (
              <div key={v.title} className="border-t border-line pt-6">
                <dt className="flex items-baseline gap-3">
                  <span className="font-serif text-sm text-teal-dark">0{i + 1}</span>
                  <span className="text-lg font-semibold">{v.title}</span>
                </dt>
                <dd className="mt-3 leading-relaxed text-slate">{v.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="grid gap-8 rounded-2xl border border-line p-8 sm:p-12 lg:grid-cols-[1fr_1.5fr]">
            <h2 className="font-serif text-3xl font-semibold">{a.originsTitle}</h2>
            <p className="text-lg leading-relaxed text-slate">{a.origins}</p>
          </div>
        </Container>
      </section>

      <ClosingCta title={t.home.closingTitle} text={t.home.closingText} cta={t.home.ctaSecondary} />
    </>
  );
}
