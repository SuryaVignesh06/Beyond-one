import { approvedTestimonials } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";

export function TestimonialsSection() {
  if (approvedTestimonials.length === 0) {
    return null;
  }

  return (
    <Section surface="canvas" ariaLabelledBy="testimonials-heading">
      <Container>
        <div className="space-y-10">
          <Heading as="h2" variant="section" id="testimonials-heading">
            Collaborations.
          </Heading>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {approvedTestimonials.map((item) => (
              <figure
                key={`${item.author}-${item.company}`}
                className="flex flex-col justify-between rounded-[var(--radius-card)] border border-border bg-surface p-8"
              >
                <blockquote className="type-lead text-ink">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4 text-[0.875rem]">
                  <p className="font-semibold text-ink">{item.author}</p>
                  <p className="text-muted">
                    {item.role}, {item.company}
                  </p>
                  {item.context ? (
                    <p className="mt-1 text-muted">{item.context}</p>
                  ) : null}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
