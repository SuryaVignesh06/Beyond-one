import type { Metadata } from "next";
import Image from "@/components/ui/SiteImage";
import { notFound } from "next/navigation";
import { approvedProjects, getApprovedProjectBySlug } from "@/content/projects";
import { getServiceById } from "@/content/services";
import { createPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { TextLink } from "@/components/ui/Button";
import { CTASection } from "@/components/sections/CTASection";

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return approvedProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getApprovedProjectBySlug(slug);
  if (!project) {
    return createPageMetadata({
      title: "Project not found",
      description: "The requested project is unavailable.",
      path: `/work/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const project = getApprovedProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = approvedProjects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    approvedProjects.length > 1
      ? approvedProjects[(currentIndex + 1) % approvedProjects.length]
      : undefined;

  return (
    <>
      <Section surface="canvas" spacing="hero" ariaLabelledBy="case-title">
        <Container>
          <div className="max-w-[52rem] space-y-5">
            <p className="type-meta text-muted">
              {project.services
                .map((id) => getServiceById(id).shortTitle)
                .join(" / ")}
              {project.year ? ` • ${project.year}` : ""}
              {project.industry ? ` • ${project.industry}` : ""}
            </p>
            <Heading as="h1" variant="hero" id="case-title" className="text-ink">
              {project.title}
            </Heading>
            <p className="type-lead max-w-[56ch] text-ink-secondary">
              {project.summary}
            </p>
          </div>

          <div className="mt-10 aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-feature)] border border-border bg-surface">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              priority
              sizes="(max-width: 1248px) 100vw, 1248px"
              className="h-full w-full object-cover"
            />
          </div>
        </Container>
      </Section>

      {project.challenge || project.approach || project.outcomes?.length ? (
        <Section surface="surface" ariaLabel="Project overview">
          <Container size="narrow">
            <div className="space-y-10">
              {project.challenge ? (
                <div className="space-y-3">
                  <Heading as="h2" variant="subheading">
                    Challenge
                  </Heading>
                  <p className="type-body text-ink-secondary">{project.challenge}</p>
                </div>
              ) : null}

              {project.approach ? (
                <div className="space-y-3">
                  <Heading as="h2" variant="subheading">
                    Approach
                  </Heading>
                  <p className="type-body text-ink-secondary">{project.approach}</p>
                </div>
              ) : null}

              {project.outcomes?.length ? (
                <div className="space-y-3">
                  <Heading as="h2" variant="subheading">
                    Outcomes
                  </Heading>
                  <ul className="space-y-2 text-ink-secondary">
                    {project.outcomes.map((outcome) => (
                      <li key={outcome} className="type-body flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {project.reflection ? (
                <div className="space-y-3 border-t border-border pt-6">
                  <Heading as="h2" variant="subheading">
                    Reflection
                  </Heading>
                  <p className="type-body text-ink-secondary">{project.reflection}</p>
                </div>
              ) : null}
            </div>
          </Container>
        </Section>
      ) : null}

      {project.gallery?.length ? (
        <Section surface="canvas" ariaLabel="Project gallery">
          <Container>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.gallery.map((asset) => (
                <figure key={asset.src} className="space-y-2">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-media)] border border-border bg-surface">
                    <Image
                      src={asset.src}
                      alt={asset.alt}
                      width={asset.width}
                      height={asset.height}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {asset.caption ? (
                    <figcaption className="type-meta text-muted">
                      {asset.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {nextProject ? (
        <Section surface="canvas" spacing="compact" ariaLabel="Next project">
          <Container>
            <div className="flex items-center justify-between border-t border-border pt-8">
              <span className="type-meta text-muted">Next project</span>
              <TextLink href={`/work/${nextProject.slug}`}>
                {nextProject.title}
              </TextLink>
            </div>
          </Container>
        </Section>
      ) : null}

      <CTASection />
    </>
  );
}

