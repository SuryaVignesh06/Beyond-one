import { Check, Minus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading, SectionIntro } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";

const FRAGMENTED = [
  "Separate briefs repeated across identity, web and marketing",
  "Visual drift between slides, social feeds and the live site",
  "Last-minute handoff friction between designers and developers",
  "Unclear milestones and scattered final source files",
];

const BEYOND_ONE = [
  "One studio conversation covering brand, web and campaigns",
  "Shared typography, color and layout system across every channel",
  "Design and frontend engineering aligned from first wireframe to launch",
  "Defined scope, staged reviews and organized final deliverables",
];

export function ApproachComparisonSection() {
  return (
    <Section surface="canvas" ariaLabelledBy="comparison-heading">
      <Container>
        <div className="space-y-12 md:space-y-14">
          <Reveal>
            <SectionIntro
              id="comparison-heading"
              title="What working with us looks like."
              lead="No inflated claims about rivals — simply the difference between fragmented handoffs and one connected studio."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            <Reveal variant="left">
              <div className="h-full rounded-[var(--radius-feature)] border border-border bg-surface p-7 md:p-9">
                <p className="type-meta font-semibold text-muted">
                  Fragmented approach
                </p>
                <Heading as="h3" variant="subheading" className="mt-2 text-ink-secondary">
                  Disconnected pieces
                </Heading>
                <ul className="mt-6 space-y-4">
                  {FRAGMENTED.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 border-t border-border pt-4 text-ink-secondary first:border-t-0 first:pt-0"
                    >
                      <Minus
                        aria-hidden="true"
                        className="mt-1 h-4 w-4 shrink-0 text-muted"
                      />
                      <span className="type-body">{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div
                className="h-full rounded-[var(--radius-feature)] border border-brand/25 p-7 text-on-dark md:p-9"
                style={{
                  background:
                    "linear-gradient(155deg, #07513f 0%, #063329 100%)",
                }}
              >
                <p className="type-meta inline-flex items-center gap-2 font-semibold text-on-dark-muted">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-accent"
                  />
                  <span>Beyond One</span>
                </p>
                <Heading as="h3" variant="subheading" className="mt-2 text-on-dark">
                  One coherent direction
                </Heading>
                <ul className="mt-6 space-y-4">
                  {BEYOND_ONE.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 border-t border-on-dark-muted/15 pt-4 text-on-dark-muted first:border-t-0 first:pt-0"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-1 h-4 w-4 shrink-0 text-accent"
                        strokeWidth={2.5}
                      />
                      <span className="type-body text-on-dark/95">{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
