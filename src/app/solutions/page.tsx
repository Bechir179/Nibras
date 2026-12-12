import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { ButtonLink, Container, Eyebrow, PageHeader, StatusBadge } from "@/components/ui";

const t = getDictionary();
const s = t.solutions;

export const metadata: Metadata = {
  title: "Solutions: AI Inventory Intelligence",
  description:
    "AI Inventory Intelligence, Nibras's first product in development: demand forecasting, stock-risk detection and reorder recommendations for distributors and wholesalers.",
};

const stateStyle: Record<string, string> = {
  now: "bg-teal text-ink",
  next: "bg-navy text-white",
  later: "bg-line text-slate",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeader eyebrow={t.nav.solutions} title={s.title} lead={s.lead} />

      <section className="py-16 sm:py-20" aria-labelledby="aii">
        <Container>
          <div className="flex flex-wrap items-center gap-4">
            <h2 id="aii" className="font-serif text-3xl font-semibold sm:text-4xl">AI Inventory Intelligence</h2>
            <StatusBadge>{t.status.concept}</StatusBadge>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <Eyebrow>{s.problemTitle}</Eyebrow>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-slate">
                {s.problem.map((p) => <p key={p}>{p}</p>)}
              </div>
            </div>
            <aside className="rounded-2xl bg-ink p-8 text-white">
              <Eyebrow dark>{s.forTitle}</Eyebrow>
              <ul className="mt-5 space-y-3">
                {s.forList.map((x) => (
                  <li key={x} className="flex items-center gap-3 font-serif text-xl">
                    <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-white/65">{s.forNote}</p>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-16 sm:py-20" aria-labelledby="features">
        <Container>
          <h2 id="features" className="font-serif text-3xl font-semibold">{s.featuresTitle}</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {s.features.map((f, i) => (
              <article key={f.title} className="rounded-2xl bg-white p-7">
                <span className="font-serif text-sm font-semibold text-teal-dark">0{i + 1}</span>
                <h3 className="mt-2 text-xl font-semibold">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{f.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 grid gap-6 rounded-2xl border border-teal/30 bg-white p-7 sm:p-9 md:grid-cols-[auto_1fr] md:items-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-teal-soft font-mono text-sm font-semibold text-teal-dark" aria-hidden="true">.csv</span>
            <div>
              <h3 className="text-xl font-semibold">{s.dataTitle}</h3>
              <p className="mt-2 leading-relaxed text-slate">{s.data}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20" aria-labelledby="stage">
        <Container>
          <h2 id="stage" className="font-serif text-3xl font-semibold">{s.stepsTitle}</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-4">
            {s.steps.map((st) => (
              <li key={st.label} className="rounded-2xl border border-line p-6">
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${stateStyle[st.state]}`}>
                  {s.stateLabels[st.state as keyof typeof s.stateLabels]}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{st.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{st.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-14 flex flex-col gap-6 rounded-2xl bg-navy p-8 text-white sm:p-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-serif text-2xl font-semibold">{s.pilotTitle}</h2>
              <p className="mt-2 text-white/75">{s.pilotText}</p>
            </div>
            <ButtonLink href="/contact/">{s.pilotCta}</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
