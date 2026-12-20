import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Button, TextLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Section surface="canvas" spacing="hero" ariaLabelledBy="not-found-heading">
      <Container size="narrow">
        <div className="space-y-6">
          <p className="type-meta font-semibold text-accent-ink">404</p>
          <Heading as="h1" variant="hero" id="not-found-heading" className="text-ink">
            Page not found.
          </Heading>
          <p className="type-lead max-w-[46ch] text-ink-secondary">
            The page you are looking for is not available or may have moved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
            <Button href="/">Return home</Button>
            <TextLink href="/services">Explore our services</TextLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
