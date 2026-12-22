import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "@/components/ui/SiteImage";

import {
  Aperture,
  Box,
  Camera,
  Command,
  Eye,
  Layers,
  Palette,
  PenTool,
  PlusCircle,
  Shapes,
} from "lucide-react";
import { homeFaqs } from "@/content/faqs";

import { studioPrinciples } from "@/content/studio";
import { BRAND } from "@/lib/brand";
import { Heading } from "@/components/ui/Heading";
import { Button, TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Journey } from "@/components/sections/EditorialMotion";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQAccordionSection } from "@/components/sections/FAQAccordionSection";
import { PaperCraft } from "@/components/ui/PaperCraft";
import { ServiceShowcase } from "@/components/sections/ServiceShowcase";
import { GrowthStory } from "@/components/sections/GrowthStory";
import { ProcessStepsSection } from "@/components/sections/ProcessStepsSection";
import { ChallengesSection } from "@/components/sections/ChallengesSection";
import { BenefitsGridSection } from "@/components/sections/BenefitsGridSection";
import { ApproachComparisonSection } from "@/components/sections/ApproachComparisonSection";
import { CTASection } from "@/components/sections/CTASection";
import "./editorial.css";

const fan = [0, 1, 2, 3, 4, 5, 6];
const folder = [15, 8, 13, 14, 7, 10, 6, 12];
const icons = [
  PenTool,
  Palette,
  Aperture,
  Layers,
  Box,
  Camera,
  Shapes,
  Command,
];

function Art({ id }: { id: number }) {
  return (
    <Image
      src={`/editorial/${id}.webp`}
      alt=""
      width={307}
      height={307}
      unoptimized
    />
  );
}
function Deck({ cards, hero = false }: { cards: number[]; hero?: boolean }) {
  return (
    <div
      className={hero ? "deck fan" : "deck staircase"}
      data-start=""
      data-fan={hero ? "" : undefined}
      aria-hidden="true"
    >
      {cards.map((id, i) => (
        <div
          key={id}
          className="fly"
          style={
            {
              "--i": i,
              "--col": (i % 3) - 1,
              "--row": i < 3 ? -1 : 1,
            } as CSSProperties
          }
        >
          <div className="print">
            <Art id={id} />
          </div>
        </div>
      ))}
      {hero && (
        <>
          <span className="bubble">Branding</span>
          <span className="bubble">Campaigns</span>
        </>
      )}
    </div>
  );
}
function Symbols() {
  return (
    <div className="symbols" aria-hidden="true">
      {icons.map((Icon, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>
          <Icon />
        </span>
      ))}
    </div>
  );
}
function Intro() {
  return (
    <Journey>
      <section className="opening">
        <PaperCraft />
        <Heading as="h1" variant="hero">
          {BRAND.headline
            .join(" ")
            .split(" ")
            .map((word, i, words) => (
              <span key={word} style={{ animationDelay: i * 120 + "ms" }}>
                {word}
                {i === words.length - 1 ? "." : " "}
              </span>
            ))}
        </Heading>
        <Deck cards={fan} hero />
        <p>{BRAND.subtext}</p>
        <div className="actions">
          <Button href={BRAND.cta.href}>{BRAND.cta.label}</Button>
          <TextLink href="/services" withArrow={false}>
            Our services
          </TextLink>
        </div>
      </section>
      <GrowthStory />
    </Journey>
  );
}
function Studio() {
  return (
    <Journey>
      <div className="statement chapter">
        <Heading>
          Customers might find you in a feed, on a shelf or through a search.
          They should recognize you wherever they land.
        </Heading>
        <Deck cards={folder.slice(0, 6)} />
      </div>
      <section className="vision chapter">
        <Reveal className="vision-copy">
          <div className="vision-meta">
            <span className="vision-badge" aria-hidden="true">
              <Eye size={17} strokeWidth={1.6} />
            </span>
            <p className="studio-kicker">Our approach</p>
          </div>
          <Heading>{studioPrinciples[0].title}.</Heading>
          <p>{studioPrinciples[0].description}</p>
          <Link href="/about" className="vision-pill">
            How we work
          </Link>
          <Symbols />
        </Reveal>
        <div className="folder">
          <div className="folder-head">
            <span>Beyond One</span>
            <Link href="/contact" className="folder-create">
              <PlusCircle size={14} strokeWidth={2} aria-hidden="true" />
              Start
            </Link>
          </div>
          <div className="folder-tab">
            <strong>Studio collection</strong>
          </div>
          <div data-end="" className="collection" aria-hidden="true">
            {folder.map((id) => (
              <Art key={id} id={id} />
            ))}
          </div>
        </div>
      </section>
    </Journey>
  );
}
export default function HomePage() {
  return (
    <div className="editorial">
      <Intro />
      <ChallengesSection />
      <BenefitsGridSection />
      <ServiceShowcase />
      <Studio />
      <ProcessStepsSection />
      <SelectedWorkSection />
      <ApproachComparisonSection />
      <TestimonialsSection />
      <FAQAccordionSection
        items={homeFaqs}
        title="Frequently asked questions"
      />
      <CTASection projectPicker primaryLabel="Let’s connect" />
    </div>
  );
}
