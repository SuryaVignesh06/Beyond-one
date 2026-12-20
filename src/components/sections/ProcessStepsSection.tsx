import { processSteps } from "@/content/studio";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading, SectionIntro } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function ProcessStepsSection() {
  return (
    <Section id="process" surface="surface" ariaLabelledBy="process-heading" className="scroll-mt-8">
      <Container>
        <div className="space-y-12 md:space-y-14">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionIntro
                id="process-heading"
                title="From conversation to launch."
                lead="Four clear stages, each ending with something tangible to review and approve."
              />
              <div className="shrink-0">
                <Button href="/contact" variant="secondary">
                  Tell us about your project
                </Button>
              </div>
            </div>
          </Reveal>

          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, idx) => (
              <li key={step.number} className="h-full">
                <Reveal
                  delay={idx * 85}
                  className="flex h-full flex-col rounded-[var(--radius-card)] border border-border bg-surface/60 p-6 transition-all duration-[280ms] ease-[var(--ease-studio)] hover:-translate-y-0.5 hover:border-brand/40 hover:bg-canvas hover:shadow-subtle"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[0.875rem] font-semibold tracking-wide text-accent-ink">
                      {step.number}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-border" />
                  </div>
                  <Heading as="h3" variant="card" className="mt-4 text-ink">
                    {step.title}
                  </Heading>
                  <p className="type-body mt-3 text-ink-secondary">
                    {step.description}
                  </p>
                  <p className="mt-auto pt-5 text-[0.875rem] text-muted">
                    <span className="font-semibold text-ink">Output:</span>{" "}
                    {step.output}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
