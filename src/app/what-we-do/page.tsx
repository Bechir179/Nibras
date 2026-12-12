import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { ClosingCta } from "@/components/ClosingCta";
import { AreaIcon, Container, PageHeader } from "@/components/ui";

const t = getDictionary();
const w = t.whatWeDo;

export const metadata: Metadata = {
  title: "What we do",
  description: "Artificial intelligence, software engineering and cybersecurity: the problems Nibras aims to solve for businesses in Mauritania and Africa.",
};

export default function WhatWeDoPage() {
  return (
    <>
      <PageHeader eyebrow={t.nav.whatWeDo} title={w.title} lead={w.lead} />
      <section className="py-16 sm:py-20">
        <Container className="space-y-6">
          {t.areas.map((a, i) => (
            <article id={a.key} key={a.key} className="scroll-mt-24 grid gap-8 rounded-2xl border border-line p-7 sm:p-10 lg:grid-cols-[1fr_1.2fr_1fr]">
              <div>
                <AreaIcon area={a.key} />
                <p className="mt-5 font-serif text-sm text-teal-dark">0{i + 1}</p>
                <h2 className="mt-1 font-serif text-2xl font-semibold sm:text-3xl">{a.title}</h2>
                <p className="mt-3 leading-relaxed text-slate">{a.short}</p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">{w.problemsLabel}</h3>
                <ul className="mt-4 space-y-3">
                  {a.problems.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed text-slate">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-mist p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">{w.approachLabel}</h3>
                <p className="mt-3 leading-relaxed text-slate">{a.approach}</p>
              </div>
            </article>
          ))}
          <p className="pt-4 text-sm text-slate">{w.note}</p>
        </Container>
      </section>
      <ClosingCta title={t.home.closingTitle} text={t.home.closingText} cta={t.home.ctaSecondary} />
    </>
  );
}
