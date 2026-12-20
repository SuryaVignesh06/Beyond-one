import { studioPrinciples } from "@/content/studio";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";

export function PrinciplesSection() {
  return (
    <Section surface="canvas" ariaLabelledBy="principles-heading">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="space-y-4 lg:col-span-5">
            <Heading as="h2" variant="section" id="principles-heading">
              Good work starts with a clear direction.
            </Heading>
            <p className="type-lead max-w-[40ch] text-ink-secondary">
              Rather than treating branding, web and marketing as separate
              vendors, we build them around one practical plan.
            </p>
          </Reveal>

          <div className="lg:col-span-7 lg:pl-8">
            <ul className="divide-y divide-border border-t border-border">
              {studioPrinciples.map((principle, idx) => (
                <li key={principle.title} className="py-6 md:py-7">
                  <Reveal delay={idx * 90}>
                    <Heading as="h3" variant="card" className="text-ink">
                      {principle.title}
                    </Heading>
                    <p className="type-body mt-2 max-w-[58ch] text-ink-secondary">
                      {principle.description}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
