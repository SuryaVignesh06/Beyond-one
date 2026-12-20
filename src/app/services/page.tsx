import type { Metadata } from "next";
import { services } from "@/content/services";
import { createPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Button, TextLink } from "@/components/ui/Button";
import { ServiceArtwork } from "@/components/ui/Artwork";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = createPageMetadata({
  title: "Services",
  description:
    "Explore Beyond One's branding, websites and digital marketing services, connected by one clear creative direction.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Section surface="canvas" spacing="hero" ariaLabelledBy="services-hub-heading">
        <Container>
          <div className="max-w-[52rem] space-y-5">
            <p className="type-meta font-semibold text-brand">Services</p>
            <Heading as="h1" variant="hero" id="services-hub-heading" className="text-ink">
              Creative services, connected by one direction.
            </Heading>
            <p className="type-lead max-w-[54ch] text-ink-secondary">
              Work with Beyond One on a single discipline or bring identity,
              website design and marketing into one cohesive project.
            </p>
            <div className="pt-2">
              <Button href="/contact">Discuss your needs</Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="surface" ariaLabel="Service offerings">
        <Container>
          <div className="divide-y divide-border border-y border-border">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 60}>
                <article
                  className="grid grid-cols-1 items-center gap-8 py-12 md:py-16 lg:grid-cols-12 lg:gap-12"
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
                    <TextLink href={service.href}>{service.ctaLabel}</TextLink>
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
