import Image from "@/components/ui/SiteImage";
import { BRAND } from "@/lib/brand";
import { Plus } from "lucide-react";
import type { FAQItem } from "@/types/content";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./FAQAccordionSection.module.css";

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
    <Section
      id={id}
      surface={surface}
      ariaLabelledBy={id + "-heading"}
      className="scroll-mt-8"
    >
      <Container className={styles.thread}>
        <div className="studio-rails">
          <div className="studio-intro">
            <Heading id={id + "-heading"}>{title}</Heading>
            <p className="type-lead">
              A few answers before we talk. Select a question to read our reply.
            </p>
          </div>
          <div className={styles.messages}>
            {items.map((item, index) => (
              <Reveal key={item.id} delay={(index % 3) * 50}>
                <details
                  id={"faq-" + item.id}
                  className="faq-item"
                  open={index === 0}
                >
                  <summary>
                    <span aria-hidden className={styles.toggle}>
                      <Plus size={20} />
                    </span>
                    <span>{item.question}</span>
                  </summary>
                  <div className={styles.reply}>
                    <div>
                      <Image
                        unoptimized
                        className="studio-mark"
                        src={BRAND.logoSrc}
                        width={BRAND.logoWidth}
                        height={BRAND.logoHeight}
                        alt=""
                      />
                    </div>
                    <p>
                      <span className="sr-only">Beyond One replies </span>
                      {item.answer}
                    </p>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
          <TextLink href="/contact">Ask another question</TextLink>
        </div>
      </Container>
    </Section>
  );
}
