import type { Metadata } from "next";
import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { approvedProjects, hasApprovedProjects } from "@/content/projects";
import { getServiceById } from "@/content/services";
import { createPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading, SectionIntro } from "@/components/ui/Heading";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = createPageMetadata({
  title: "Work",
  description: "Selected branding, website and digital marketing projects by Beyond One.",
  path: "/work",
  noIndex: !hasApprovedProjects,
});

export default function WorkPage() {
  if (!hasApprovedProjects) {
    notFound();
  }

  return (
    <>
      <Section surface="canvas" spacing="hero" ariaLabelledBy="work-heading">
        <Container>
          <SectionIntro
            id="work-heading"
            title="Selected work."
            lead="Approved projects across branding, websites and digital marketing."
          />

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
            {approvedProjects.map((project) => (
              <article key={project.slug}>
                <Link
                  href={`/work/${project.slug}`}
                  className="group block focus-visible:rounded-[var(--radius-media)]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-media)] border border-border bg-surface">
                    <Image
                      src={project.cover.src}
                      alt={project.cover.alt}
                      width={project.cover.width}
                      height={project.cover.height}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="h-full w-full object-cover transition-transform duration-[420ms] ease-[var(--ease-studio)] group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-4 space-y-1.5">
                    <p className="type-meta text-muted">
                      {project.services
                        .map((id) => getServiceById(id).shortTitle)
                        .join(" / ")}
                      {project.year ? ` • ${project.year}` : ""}
                    </p>
                    <Heading
                      as="h2"
                      variant="card"
                      className="text-ink transition-colors group-hover:text-brand"
                    >
                      {project.title}
                    </Heading>
                    <p className="type-body text-ink-secondary">{project.summary}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <CTASection
        title="Have a similar project in mind?"
        description="Tell us about your goals and we'll explore how Beyond One can help."
      />
    </>
  );
}

