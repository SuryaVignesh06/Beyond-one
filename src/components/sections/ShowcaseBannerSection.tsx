import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { ShowcaseBannerArtwork } from "@/components/ui/Artwork";
import { Reveal } from "@/components/ui/Reveal";

const OUTCOMES = [
  {
    label: "Cohesive identity",
    title: "Look unmistakable everywhere",
    description:
      "Typography, color, layout and voice built as one disciplined system across print, decks and digital channels.",
  },
  {
    label: "Reliable web",
    title: "Turn visits into real enquiries",
    description:
      "Fast, responsive websites engineered with clear navigation, accessible markup and direct enquiry paths.",
  },
  {
    label: "Focused marketing",
    title: "Stay visible with a clear plan",
    description:
      "Campaign creative and social content aligned tightly to your brand so every post reinforces the same story.",
  },
];

/**
 * Wide visual showcase + 3-column outcome row inspired by CodeDale's strong
 * media-first rhythm below the hero.
 */
export function ShowcaseBannerSection() {
  return (
    <Section surface="canvas" spacing="compact" ariaLabelledBy="showcase-heading">
      <Container>
        <div className="space-y-12 md:space-y-16">
          <Reveal>
            <ShowcaseBannerArtwork />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {OUTCOMES.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 90}>
                <article className="group h-full rounded-[var(--radius-card)] border border-border border-t-2 border-t-brand/30 bg-surface p-7 transition-all duration-[280ms] ease-[var(--ease-studio)] hover:-translate-y-0.5 hover:border-t-brand hover:bg-canvas hover:shadow-elevated md:p-8">
                  <p className="type-meta inline-flex items-center gap-2 font-semibold text-accent-ink">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                    />
                    <span>{item.label}</span>
                  </p>
                  <Heading
                    as="h2"
                    variant="card"
                    id={idx === 0 ? "showcase-heading" : undefined}
                    className="mt-3 text-ink"
                  >
                    {item.title}
                  </Heading>
                  <p className="type-body mt-3 text-ink-secondary">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
