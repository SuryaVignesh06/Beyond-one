import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Button, TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  headingId?: string;
}

export function CTASection({
  title = "Let's make something that matters.",
  description = "Tell us what you're working on. We'll explore where Beyond One can help.",
  primaryLabel = "Start a project",
  primaryHref = "/contact",
  headingId = "closing-cta-heading",
}: CTASectionProps) {
  return (
    <Section surface="canvas" spacing="default" ariaLabelledBy={headingId}>
      <Container>
        <Reveal>
          <div className="rounded-[var(--radius-feature)] bg-[var(--lime)] px-5 py-12 md:px-12 md:py-16 lg:px-16 lg:py-20">
            <div className="max-w-[44rem] space-y-6">
              <Heading
                as="h2"
                variant="section"
                id={headingId}
                className="text-ink"
              >
                {title}
              </Heading>
              <p className="type-lead max-w-[50ch] text-ink">{description}</p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
                <Button href={primaryHref} variant="primary">
                  {primaryLabel}
                </Button>
                <TextLink
                  href={`mailto:${site.email}`}

                  withArrow={false}
                >
                  {site.email}
                </TextLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
