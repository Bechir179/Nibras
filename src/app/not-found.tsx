import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-32">
      <p className="font-serif text-sm text-teal-dark">404</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold">Page not found</h1>
      <p className="mt-4 text-slate">The page you are looking for does not exist.</p>
      <div className="mt-8"><ButtonLink href="/" variant="ghostDark">Back to home</ButtonLink></div>
    </Container>
  );
}
