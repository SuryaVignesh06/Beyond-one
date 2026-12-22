import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { services } from "@/content/services";
import { createPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Button, TextLink } from "@/components/ui/Button";
import { ServiceArtwork } from "@/components/ui/Artwork";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import Image from "@/components/ui/SiteImage";
import styles from "./ServicesHero.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Services",
  description:
    "Explore Beyond One's branding, websites and digital marketing services, connected by one clear creative direction.",
  path: "/services",
});

const dotColors = ["var(--paper-green)", "var(--electric)", "var(--color-accent)"];

export default function ServicesPage() {
  return (
    <>
      <Section
        surface="canvas"
        spacing="hero"
        ariaLabelledBy="services-hub-heading"
        className={styles.hero}
      >
        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="studio-kicker">Services</p>
              <Heading
                as="h1"
                variant="hero"
                id="services-hub-heading"
                className="text-ink"
              >
                One studio for{" "}
                <span className={styles.accentText}>your brand.</span>
              </Heading>
              <p className="type-lead max-w-[48ch] text-ink-secondary">
                Start with a logo, a website or an Instagram campaign. We can
                build on the identity you have or design one from scratch.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                <Button href="/contact">Discuss your needs</Button>
                <TextLink href="#offerings" withArrow={false}>
                  Explore offerings
                </TextLink>
              </div>
              <nav aria-label="Jump to service" className={styles.pills}>
                {services.map((service, i) => (
                  <Link
                    key={service.id}
                    href={`#service-${service.id}`}
                    className={styles.pill}
                    style={{ "--dot": dotColors[i % dotColors.length] } as CSSProperties}
                  >
                    <i aria-hidden="true" />
                    <span>
                      0{i + 1} {service.shortTitle}
                    </span>
                  </Link>
                ))}
              </nav>
            </div>

            <div className="lg:col-span-6">
              <div className={styles.collage}>
                <Link
                  href="#service-branding"
                  className={`${styles.card} ${styles.cardMain}`}
                >
                  <Image
                    src="/editorial/6.webp"
                    alt="Branding and identity editorial artwork"
                    width={307}
                    height={307}
                    unoptimized
                    priority
                  />
                  <span className={styles.cardLabel}>
                    <i aria-hidden="true" />
                    Branding
                  </span>
                </Link>

                <Link
                  href="#service-websites"
                  className={`${styles.card} ${styles.cardSide}`}
                >
                  <Image
                    src="/studio/site-preview.webp"
                    alt="Beyond One website homepage preview"
                    width={1280}
                    height={856}
                    unoptimized
                    priority
                  />
                  <span className={styles.cardLabel}>
                    <i aria-hidden="true" />
                    Websites
                  </span>
                </Link>

                <Link
                  href="#service-digital-marketing"
                  className={`${styles.card} ${styles.cardLower}`}
                >
                  <Image
                    src="/editorial/1.webp"
                    alt="Campaign and digital marketing editorial artwork"
                    width={307}
                    height={307}
                    unoptimized
                    priority
                  />
                  <span className={styles.cardLabel}>
                    <i aria-hidden="true" />
                    Campaigns
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="offerings" surface="surface" ariaLabel="Service offerings">
        <Container>
          <div className="divide-y divide-border border-y border-border">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 60}>
                <article
                  id={`service-${service.id}`}
                  className="grid scroll-mt-24 grid-cols-1 items-center gap-8 py-12 md:py-16 lg:grid-cols-12 lg:gap-12"
                >
                  <div
                    className={`lg:col-span-5 ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <ServiceArtwork serviceId={service.id} />
                  </div>

                  <div
                    className={`space-y-4 lg:col-span-7 ${
                      index % 2 === 1 ? "lg:order-1 lg:pr-6" : "lg:pl-6"
                    }`}
                  >
                    <Heading as="h2" variant="section" className="text-ink">
                      {service.title}
                    </Heading>
                    <p className="type-subheading text-brand-deep">
                      {service.tagline}
                    </p>
                    <p className="type-body max-w-[58ch] text-ink-secondary">
                      {service.detailIntro}
                    </p>

                    <ul className="grid grid-cols-1 gap-x-6 gap-y-2 pt-2 text-[0.9375rem] text-ink sm:grid-cols-2">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4">
                      <TextLink href={service.href}>
                        {service.ctaLabel}
                      </TextLink>
                      <Button
                        href={`/contact?service=${service.id}`}
                        variant="secondary"
                        size="sm"
                      >
                        Discuss {service.shortTitle.toLowerCase()}
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CTASection
        title="Need a combined scope?"
        description="Tell us which touchpoints you want to align and we'll shape the conversation around them."
        primaryHref="/contact?service=combined"
      />
    </>
  );
}
