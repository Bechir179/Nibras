import { Beacon, ButtonLink, Container } from "./ui";

export function ClosingCta({ title, text, cta }: { title: string; text: string; cta: string }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <Beacon className="absolute -bottom-28 -right-20 h-96 w-96 opacity-50" />
      <Container className="relative flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-semibold">{title}</h2>
          <p className="mt-3 text-white/75">{text}</p>
        </div>
        <ButtonLink href="/contact/">{cta}</ButtonLink>
      </Container>
    </section>
  );
}
