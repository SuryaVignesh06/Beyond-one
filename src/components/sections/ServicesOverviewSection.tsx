import { services } from "@/content/services";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading, SectionIntro } from "@/components/ui/Heading";
import { TextLink } from "@/components/ui/Button";
import { ServiceArtwork } from "@/components/ui/Artwork";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesOverviewSection() {
  return (
    <Section surface="surface" ariaLabelledBy="services-heading">
      <Container>
        <div className="space-y-12 md:space-y-16">
          <Reveal>
            <SectionIntro
              id="services-heading"
              title="Everything your brand needs to move forward."
              lead="From the way your brand looks to the way it reaches people, we connect the work that matters."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-9">
            {services.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 100}>
                <article className="group flex h-full flex-col rounded-[var(--radius-card)] border border-border bg-canvas p-5 transition-all duration-[280ms] ease-[var(--ease-studio)] hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-elevated md:p-6">
                  <ServiceArtwork serviceId={service.id} />

                  <div className="mt-6 flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-3">
                      <Heading as="h3" variant="card" className="text-ink">
                        {service.title}
                      </Heading>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-6 rounded-full bg-brand/25 transition-colors duration-[220ms] group-hover:bg-accent"
                      />
                    </div>

                    <p className="mt-2 text-[0.9375rem] font-medium leading-snug text-brand">
                      {service.tagline}
                    </p>

                    <p className="type-body mt-3 text-ink-secondary">
                      {service.summary}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-border pt-4 text-[0.875rem] text-muted">
                      {service.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-4">
                      <TextLink href={service.href}>{service.ctaLabel}</TextLink>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
