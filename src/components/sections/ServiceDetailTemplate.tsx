import { deliverableId } from "@/content/services";
import type { ServiceItem } from "@/types/content";
import { approvedProjects } from "@/content/projects";
import { services } from "@/content/services";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading, SectionIntro } from "@/components/ui/Heading";
import { Button, TextLink } from "@/components/ui/Button";

import { ServiceArtwork } from "@/components/ui/Artwork";
import { FAQAccordionSection } from "@/components/sections/FAQAccordionSection";
import { CTASection } from "@/components/sections/CTASection";
import { BrandArc } from "./BrandArc";
import { BRAND } from "@/lib/brand";
import Image from "@/components/ui/SiteImage";

interface ServiceDetailTemplateProps {
  service: ServiceItem;
}

export function ServiceDetailTemplate({ service }: ServiceDetailTemplateProps) {
  const relatedProjects = approvedProjects.filter((project) =>
    project.services.includes(service.id),
  );
  const otherServices = services.filter((item) => item.id !== service.id);

  return (
    <>
      <Section
        surface="canvas"
        spacing="hero"
        ariaLabelledBy="service-hero-heading"
      >
        {service.id === "branding" ? (
          <Container size="wide" className="overflow-x-clip">
            <BrandArc branding />
          </Container>
        ) : (
          <Container>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-5 lg:col-span-6">
                <p className="studio-kicker">Service</p>
                <Heading
                  as="h1"
                  variant="hero"
                  id="service-hero-heading"
                  className="text-ink"
                >
                  {service.title}
                </Heading>
                <p className="type-subheading text-brand-deep">
                  {service.tagline}
                </p>
                <p className="type-lead max-w-[52ch] text-ink-secondary">
                  {service.detailIntro}
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                  <Button href={`/contact?service=${service.id}`}>
                    Discuss {service.shortTitle.toLowerCase()}
                  </Button>
                  <TextLink href="/services">All services</TextLink>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ServiceArtwork serviceId={service.id} />
              </div>
            </div>
          </Container>
        )}
      </Section>

      <Section surface="surface" ariaLabelledBy="deliverables-heading">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <SectionIntro
                id="deliverables-heading"
                title="What's included."
                lead={
                  service.id === "branding"
                    ? "We agree on the files and guidance your team needs before we start designing."
                    : "Scoped around what your team actually needs — clear deliverables agreed before work starts."
                }
              />
              {service.id === "branding" && (
                <figure className="mt-8 max-w-sm">
                  <Image
                    src={BRAND.logoSrc}
                    unoptimized
                    className="studio-mark"
                    width={BRAND.logoWidth}
                    height={BRAND.logoHeight}
                    alt="Beyond One wordmark with an orange One tab and green outline"
                    sizes="(max-width: 768px) 90vw, 384px"
                  />
                  <figcaption className="type-meta mt-4 text-ink-secondary">
                    In our own identity, the narrow lettering keeps the name
                    compact. The orange tab draws attention to One.
                  </figcaption>
                </figure>
              )}
              {service.videoNote ? (
                <p className="type-meta mt-6 border-l-2 border-accent pl-4 text-ink-secondary">
                  {service.videoNote}
                </p>
              ) : null}
            </div>

            <div className="lg:col-span-8">
              <ul className="divide-y divide-border border-y border-border">
                {service.deliverables.map((item) => (
                  <li
                    key={item.title}
                    id={deliverableId(item.title)}
                    className="grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:gap-6"
                  >
                    <Heading
                      as="h3"
                      variant="card"
                      className="text-ink md:col-span-5"
                    >
                      {item.title}
                    </Heading>
                    <p className="type-body text-ink-secondary md:col-span-7">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="canvas" ariaLabelledBy="fit-heading">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-6">
              <Heading as="h2" variant="subheading" id="fit-heading">
                Common reasons teams reach out
              </Heading>
              <ul className="space-y-4">
                {service.problemsAddressed.map((problem) => (
                  <li
                    key={problem}
                    className="flex items-start gap-3 border-b border-border pb-4 text-ink-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent"
                    />
                    <span className="type-body">{problem}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <Heading as="h2" variant="subheading">
                How we approach {service.shortTitle.toLowerCase()}
              </Heading>
              <ol className="space-y-4">
                {service.processNotes.map((note, idx) => (
                  <li
                    key={note}
                    className="flex items-start gap-4 border-b border-border pb-4 text-ink-secondary"
                  >
                    <span className="mt-0.5 text-[0.875rem] font-semibold text-brand">
                      0{idx + 1}
                    </span>
                    <span className="type-body">{note}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      {relatedProjects.length > 0 ? (
        <Section surface="surface" ariaLabelledBy="related-work-heading">
          <Container>
            <div className="space-y-6">
              <Heading as="h2" variant="subheading" id="related-work-heading">
                Related work
              </Heading>
              <div className="flex flex-wrap gap-6">
                {relatedProjects.map((project) => (
                  <TextLink key={project.slug} href={`/work/${project.slug}`}>
                    {project.title}
                  </TextLink>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      <FAQAccordionSection
        id={`${service.slug}-faq`}
        title={`Questions about ${service.shortTitle.toLowerCase()}.`}
        surface="surface"
        items={service.faqs.map((item, idx) => ({
          id: `${service.slug}-${idx}`,
          question: item.question,
          answer: item.answer,
        }))}
      />

      <Section
        surface="canvas"
        spacing="compact"
        ariaLabelledBy="other-services-heading"
      >
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <Heading as="h2" variant="subheading" id="other-services-heading">
              Explore related capabilities
            </Heading>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
              {otherServices.map((other) => (
                <TextLink key={other.id} href={other.href}>
                  {other.title}
                </TextLink>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <CTASection
        title={`Ready to talk about ${service.shortTitle.toLowerCase()}?`}
        description="Share what you're planning and we'll follow up to discuss scope and next steps."
        primaryLabel={`Discuss ${service.shortTitle.toLowerCase()}`}
        primaryHref={`/contact?service=${service.id}`}
      />
    </>
  );
}
