import type { Metadata } from "next";
import { services } from "@/content/services";
import { studioPrinciples } from "@/content/studio";
import { createPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading, SectionIntro } from "@/components/ui/Heading";
import { Button, TextLink } from "@/components/ui/Button";
import { ServiceArtwork } from "@/components/ui/Artwork";
import { StudioMockup } from "@/components/ui/StudioMockup";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import styles from "./HowWeWork.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Beyond One is a creative studio built around the bigger picture, connecting branding, websites and digital marketing.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Section
        surface="canvas"
        spacing="hero"
        ariaLabelledBy="about-hero-heading"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="studio-kicker">About Beyond One</p>
              <Heading
                as="h1"
                variant="hero"
                id="about-hero-heading"
                className="text-ink"
              >
                One studio,{" "}
                <span className="text-[var(--paper-green)]">
                  from logo to launch.
                </span>
              </Heading>
              <p className="type-lead max-w-[50ch] text-ink-secondary">
                We design identities, build websites and plan digital campaigns.
                From the first Instagram post to the enquiry form, we help
                people recognise your brand and understand what you offer.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                <Button href="/contact">
                  Contact the studio <ArrowUpRight size={17} aria-hidden />
                </Button>{" "}
                <TextLink href="#philosophy-heading" withArrow={false}>
                  How we work
                </TextLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <StudioMockup visual="social" />
            </div>
          </div>
        </Container>
      </Section>

      <Section
        surface="surface"
        ariaLabelledBy="philosophy-heading"
        className={styles.band}
      >
        <div className={styles.backdrop} aria-hidden="true">
          <span className={`${styles.orb} ${styles.orbGreen}`} />
          <span className={`${styles.orb} ${styles.orbBlue}`} />
          <span className={`${styles.orb} ${styles.orbOrange}`} />
          <span className={styles.ring} />
          <span className={styles.ringOuter} />
        </div>
        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionIntro
                id="philosophy-heading"
                title="How we work."
                lead="Before we sketch a logo or plan a website, we ask who you want to reach and what they need to know."
              />
            </div>

            <div className="lg:col-span-7 lg:pl-8">
              <ul className="grid gap-4">
                {studioPrinciples.map((principle, idx) => (
                  <li
                    key={principle.title}
                    data-index={idx}
                    className={styles.card}
                  >
                    <span className={styles.num} aria-hidden="true">
                      0{idx + 1}
                    </span>
                    <div>
                      <Heading as="h3" variant="card" className="text-ink">
                        {principle.title}
                      </Heading>
                      <p className="type-body mt-1.5 max-w-[56ch] text-ink-secondary">
                        {principle.description}
                      </p>
                    </div>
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
              title="Where can we help?"
              lead="Choose a starting point. We can include short videos and social content in your launch."
            />

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {services.map((service, idx) => (
                <Reveal key={service.id} delay={idx * 90}>
                  <article className="flex h-full flex-col">
                    <div className="mb-6">
                      <ServiceArtwork serviceId={service.id} />
                    </div>
                    <Heading as="h3" variant="card" className="text-ink">
                      {service.title}
                    </Heading>
                    <p className="type-body mt-3 text-ink-secondary">
                      {service.summary}
                    </p>
                    <div className="mt-auto pt-4">
                      <TextLink href={service.href}>
                        {service.ctaLabel}
                      </TextLink>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <CTASection
        title="What are you planning?"
        description="Have an identity, website or campaign in mind? Send a short brief and we'll explore how to help."
      />
    </>
  );
}
