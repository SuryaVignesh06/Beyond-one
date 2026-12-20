import { Plus } from "lucide-react";
import type { FAQItem } from "@/types/content";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";

interface FAQAccordionSectionProps {
  id?: string;
  title?: string;
  items: FAQItem[];
  surface?: "canvas" | "surface";
}

export function FAQAccordionSection({
  id = "faq",
  title = "A few things you might want to know.",
  items,
  surface = "canvas",
}: FAQAccordionSectionProps) {
  return (
    <Section id={id} surface={surface} ariaLabelledBy={`${id}-heading`} className="scroll-mt-8">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Heading as="h2" variant="section" id={`${id}-heading`}>
              {title}
            </Heading>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border border-y border-border">
              {items.map((item) => (
                <details
                  key={item.id}
                  id={`faq-${item.id}`}
                  className="faq-item group"
                >
                  <summary className="flex min-h-[60px] cursor-pointer items-center justify-between gap-4 py-5 text-left text-[1.0625rem] font-semibold leading-snug text-ink transition-colors hover:text-brand md:text-[1.125rem]">
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="faq-icon inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-ink"
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </summary>
                  <div className="pb-6 pr-10">
                    <p className="type-body max-w-[62ch] text-ink-secondary">
                      {item.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
        </Reveal>
      </Container>
    </Section>
  );
}
