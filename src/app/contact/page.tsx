import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { Container, PageHeader } from "@/components/ui";
import { SocialLinks } from "@/components/SocialLinks";

const t = getDictionary();
const c = t.contact;

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Nibras in Nouakchott about our AI Inventory Intelligence pilot, partnerships or a data problem in your business.",
};

export default function ContactPage() {
  const hasSocial = Object.values(siteConfig.social).some(Boolean);
  return (
    <>
      <PageHeader eyebrow={t.nav.contact} title={c.title} lead={c.lead} />
      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <aside className="space-y-8">
            <div>
              <h2 className="font-serif text-2xl font-semibold">{c.inquiryTitle}</h2>
              <ul className="mt-4 space-y-3">
                {c.inquiryList.map((x) => (
                  <li key={x} className="flex gap-3 text-slate">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-ink p-7 text-white">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">{c.detailsTitle}</h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="text-white/50">{c.location}</dt>
                  <dd className="mt-1">{siteConfig.city}</dd>
                </div>
                {siteConfig.contact.email && (
                  <div>
                    <dt className="text-white/50">{c.email}</dt>
                    <dd className="mt-1"><a className="hover:text-teal" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></dd>
                  </div>
                )}
                {hasSocial && (
                  <div>
                    <dt className="mb-2 text-white/50">{c.social}</dt>
                    <dd><SocialLinks /></dd>
                  </div>
                )}
              </dl>
            </div>
          </aside>
          <div className="rounded-2xl border border-line p-7 sm:p-10">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
