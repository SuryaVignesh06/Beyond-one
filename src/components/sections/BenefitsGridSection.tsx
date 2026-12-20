import {
  Palette,
  Zap,
  Smartphone,
  ShieldCheck,
  Target,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading, SectionIntro } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";

const BENEFITS = [
  {
    icon: Target,
    title: "Strategy before pixels",
    description:
      "Every design and copy decision starts with your audience, offer and desired outcome.",
  },
  {
    icon: Palette,
    title: "Unified brand system",
    description:
      "Logo usage, typography, color tokens and templates built to stay consistent at any scale.",
  },
  {
    icon: Smartphone,
    title: "Mobile-first craft",
    description:
      "Layouts shaped deliberately for phones, tablets and wide desktops with zero clipping.",
  },
  {
    icon: Zap,
    title: "Fast, clean builds",
    description:
      "Lean engineering, optimized media and smooth GPU-friendly motion without bloated scripts.",
  },
  {
    icon: ShieldCheck,
    title: "Accessible by default",
    description:
      "Semantic structure, keyboard navigation, readable contrast and reduced-motion respect.",
  },
  {
    icon: Sparkles,
    title: "Ready for handover",
    description:
      "Organized source files, clear documentation and straightforward next steps at launch.",
  },
];

export function BenefitsGridSection() {
  return (
    <Section surface="canvas" ariaLabelledBy="benefits-heading">
      <Container>
        <div className="space-y-12 md:space-y-16">
          <Reveal>
            <SectionIntro
              id="benefits-heading"
              title="Built to work together, not just look good once."
              lead="Practical standards woven into every identity, website and campaign we deliver."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 65} variant="scale">
                  <article className="group flex h-full flex-col rounded-[var(--radius-card)] border border-border bg-canvas p-7 transition-all duration-[280ms] ease-[var(--ease-studio)] hover:-translate-y-1 hover:border-brand/35 hover:shadow-elevated">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand/8 text-brand transition-colors duration-[220ms] group-hover:bg-brand group-hover:text-on-dark">
                      <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <Heading as="h3" variant="card" className="mt-5 text-ink">
                      {item.title}
                    </Heading>
                    <p className="type-body mt-2.5 text-ink-secondary">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
