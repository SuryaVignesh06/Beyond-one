import type { Metadata } from "next";
import { services } from "@/content/services";
import { studioPrinciples } from "@/content/studio";
import { createPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading, SectionIntro } from "@/components/ui/Heading";
import { Button, TextLink } from "@/components/ui/Button";
import { StudioPreviewArtwork } from "@/components/ui/Artwork";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Beyond One is a creative studio built around the bigger picture, connecting branding, websites and digital marketing.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Section surface="canvas" spacing="hero" ariaLabelledBy="about-hero-heading">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="type-meta font-semibold text-brand">About</p>
              <Heading as="h1" variant="hero" id="about-hero-heading" className="text-ink">
                A creative studio for the bigger picture.
              </Heading>
              <p className="type-lead max-w-[50ch] text-ink-secondary">
                Beyond One brings branding, websites and digital marketing into
                the same conversation, so your brand communicates clearly
                wherever people meet it.
              </p>
              <div className="pt-2">
                <Button href="/contact">Contact the studio</Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <StudioPreviewArtwork />
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="surface" ariaLabelledBy="philosophy-heading">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionIntro
                id="philosophy-heading"
                title="How we think about brand work."
                lead="Thoughtful design works best when strategy, visuals and execution reinforce each other."
              />
            </div>

            <div className="lg:col-span-7 lg:pl-8">
              <ul className="divide-y divide-border border-t border-border">
                {studioPrinciples.map((principle) => (
                  <li key={principle.title} className="py-6 md:py-7">
                    <Heading as="h3" variant="card" className="text-ink">
                      {principle.title}
                    </Heading>
                    <p className="type-body mt-2 max-w-[58ch] text-ink-secondary">
                      {principle.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="canvas" ariaLabelledBy="capabilities-heading">
        <Container>
          <div className="space-y-12">
            <SectionIntro
              id="capabilities-heading"
              title="Three core capabilities."
              lead="Video and supporting creative are considered alongside these core disciplines whenever a project calls for them."
            />

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {services.map((service, idx) => (
                <Reveal key={service.id} delay={idx * 90}>
                  <article className="flex h-full flex-col rounded-[var(--radius-card)] border border-border border-t-2 border-t-brand bg-surface/50 p-7 transition-all duration-[280ms] ease-[var(--ease-studio)] hover:-translate-y-0.5 hover:bg-canvas hover:shadow-subtle">
                    <Heading as="h3" variant="card" className="text-ink">
                      {service.title}
                    </Heading>
                    <p className="type-body mt-3 text-ink-secondary">
                      {service.summary}
                    </p>
                    <div className="mt-auto pt-4">
                      <TextLink href={service.href}>{service.ctaLabel}</TextLink>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <CTASection
        title="We will make it for you."
        description="Have an identity, website or campaign in mind? Send a short brief and we'll explore how to help."
      />
    </>
  );
}
