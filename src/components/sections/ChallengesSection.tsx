import { AlertCircle, Layers, Compass } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading, SectionIntro } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";

const CHALLENGES = [
  {
    icon: Layers,
    eyebrow: "Fragmented look",
    title: "Your brand looks different on every channel.",
    description:
      "Separate decks, posts and web pages dilute recognition when there is no shared visual system guiding them.",
  },
  {
    icon: Compass,
    eyebrow: "Unclear message",
    title: "Visitors leave without knowing what you offer.",
    description:
      "Cluttered layouts and vague headlines bury your strongest work instead of leading straight to an enquiry.",
  },
  {
    icon: AlertCircle,
    eyebrow: "Disconnected vendors",
    title: "Identity, web and marketing pull in different directions.",
    description:
      "Handing a brief between unconnected teams slows progress and turns every launch into extra coordination.",
  },
];

export function ChallengesSection() {
  return (
    <Section surface="surface" ariaLabelledBy="challenges-heading">
      <Container>
        <div className="space-y-12 md:space-y-14">
          <Reveal>
            <SectionIntro
              id="challenges-heading"
              title="Sound familiar?"
              lead="Most organizations do not have a talent problem — they have a coherence problem across touchpoints."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {CHALLENGES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 90} variant="up">
                  <article className="group flex h-full flex-col rounded-[var(--radius-card)] border border-border bg-surface/65 p-7 transition-all duration-[280ms] ease-[var(--ease-studio)] hover:-translate-y-1 hover:border-brand/40 hover:bg-canvas hover:shadow-elevated md:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand/15 bg-canvas text-brand transition-colors duration-[220ms] group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:text-accent-ink">
                        <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span className="type-meta font-semibold text-muted">
                        {item.eyebrow}
                      </span>
                    </div>
                    <Heading as="h3" variant="card" className="mt-6 text-ink">
                      {item.title}
                    </Heading>
                    <p className="type-body mt-3 text-ink-secondary">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
