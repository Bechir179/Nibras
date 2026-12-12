import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { ClosingCta } from "@/components/ClosingCta";
import { Container, PageHeader } from "@/components/ui";

const t = getDictionary();
const a = t.approach;

export const metadata: Metadata = {
  title: "Our approach",
  description: "How Nibras works: understand the business problem, analyse data, design and develop, then deploy, evaluate and improve.",
};

export default function ApproachPage() {
  return (
    <>
      <PageHeader eyebrow={t.nav.approach} title={a.title} lead={a.lead} />
      <section className="py-16 sm:py-20">
        <Container>
          <ol className="relative grid gap-6 lg:grid-cols-4">
            <span className="absolute left-0 right-0 top-6 hidden h-px bg-line lg:block" aria-hidden="true" />
            {a.steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-ink font-serif text-lg font-semibold text-teal ring-8 ring-white">
                  {i + 1}
                </span>
                <h2 className="mt-6 text-xl font-semibold">{s.title}</h2>
                <p className="mt-3 leading-relaxed text-slate">{s.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 rounded-2xl bg-mist p-8 sm:p-10">
            <h2 className="font-serif text-2xl font-semibold">{a.commitmentsTitle}</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {a.commitments.map((c) => (
                <li key={c} className="flex gap-3 rounded-xl bg-white p-5 leading-relaxed text-slate">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-teal" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12l4 4 10-10" /></svg>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
      <ClosingCta title={t.home.closingTitle} text={t.home.closingText} cta={t.home.ctaSecondary} />
    </>
  );
}
