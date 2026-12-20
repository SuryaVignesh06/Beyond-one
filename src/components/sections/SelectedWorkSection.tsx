import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import { approvedProjects } from "@/content/projects";
import { getServiceById } from "@/content/services";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading, SectionIntro } from "@/components/ui/Heading";
import { TextLink } from "@/components/ui/Button";

export function SelectedWorkSection() {
  if (approvedProjects.length === 0) {
    return null;
  }

  const featured = approvedProjects.slice(0, 4);

  return (
    <Section surface="surface" ariaLabelledBy="selected-work-heading">
      <Container>
        <div className="space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionIntro
              id="selected-work-heading"
              title="Work that speaks for itself."
              lead="Selected identity, website and campaign projects."
            />
            <TextLink href="/work">View all work</TextLink>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
            {featured.map((project, index) => {
              const spanClass =
                index === 0
                  ? "md:col-span-7"
                  : index === 1
                    ? "md:col-span-5"
                    : "md:col-span-6";

              return (
                <article key={project.slug} className={spanClass}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="group block focus-visible:rounded-[var(--radius-media)]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-media)] border border-border bg-canvas">
                      <Image
                        src={project.cover.src}
                        alt={project.cover.alt}
                        width={project.cover.width}
                        height={project.cover.height}
                        sizes="(max-width: 768px) 100vw, (max-width: 1248px) 58vw, 720px"
                        className="h-full w-full object-cover transition-transform duration-[420ms] ease-[var(--ease-studio)] group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="mt-4 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.875rem] text-muted">
                        <span>
                          {project.services
                            .map((id) => getServiceById(id).shortTitle)
                            .join(" / ")}
                        </span>
                        {project.year ? <span>&bull; {project.year}</span> : null}
                      </div>
                      <Heading
                        as="h3"
                        variant="card"
                        className="text-ink transition-colors group-hover:text-brand"
                      >
                        {project.title}
                      </Heading>
                      <p className="type-body max-w-[54ch] text-ink-secondary">
                        {project.summary}
                      </p>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}

