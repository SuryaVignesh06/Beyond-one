import type { CSSProperties } from "react";
import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import {
  Aperture,
  Box,
  Camera,
  Command,
  Globe,
  Layers,
  MousePointer2,
  PenTool,
  Shapes,
  Video,
} from "lucide-react";
import { homeFaqs } from "@/content/faqs";
import { services } from "@/content/services";
import { studioPrinciples } from "@/content/studio";
import { BRAND } from "@/lib/brand";
import { Heading } from "@/components/ui/Heading";
import { Button, TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  Journey,
  Spotlight,
  ProcessRail,
} from "@/components/sections/EditorialMotion";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQAccordionSection } from "@/components/sections/FAQAccordionSection";
import { PaperCraft } from "@/components/ui/PaperCraft";
import "./editorial.css";

const fan = [0, 1, 2, 3, 4, 5, 6];
const folder = [10, 11, 12, 14, 8, 7];
const icons = [
  Aperture,
  Box,
  Camera,
  Command,
  Globe,
  Layers,
  MousePointer2,
  PenTool,
  Shapes,
  Video,
];

function Art({ id }: { id: number }) {
  if (id === 9)
    return (
      <Image
        className="studio-mark"
        src={BRAND.logoSrc}
        width={BRAND.logoWidth}
        height={BRAND.logoHeight}
        alt=""
        sizes="(max-width: 767px) 88vw, 600px"
      />
    );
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
function Ribbon({ cards }: { cards: number[] }) {
  return (
    <div className="ribbon" aria-hidden="true">
      {cards.map((id) => (
        <Art id={id} key={id} />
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
      <section className="intro chapter">
        <Reveal>
          <p className="eyebrow">Beyond One</p>
          <Heading>
            One studio for <em>your brand,</em> website and campaigns.
          </Heading>
          <p>
            Start with a new identity, a website redesign or a campaign. We
            shape the work around what your audience needs to see and do.
          </p>
          <Button href="/about">About the studio</Button>
        </Reveal>
        <div className="landing" data-end="" aria-hidden="true">
          {fan.slice(2).map((id) => (
            <Art key={id} id={id} />
          ))}
        </div>
      </section>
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
        <Deck cards={folder} />
      </div>
      <section className="vision chapter">
        <Reveal>
          <p className="eyebrow">Our approach</p>
          <Heading>{studioPrinciples[0].title}.</Heading>
          <p>{studioPrinciples[0].description}</p>
          <TextLink href="/about">How we work</TextLink>
          <Symbols />
        </Reveal>
        <div className="folder">
          <span>Beyond One</span>
          <strong>Studio collection</strong>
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
function Chapters() {
  return (
    <>
      <section className="community chapter">
        <Ribbon cards={[...folder, ...fan]} />
        <Reveal>
          <Heading>Bring us in at any stage.</Heading>
          <p>
            We can build on the identity you have or start with a blank page.
          </p>
        </Reveal>
        <Ribbon cards={[9, 12, 6, 15, 3, 13, 10, 7, 14, 11, 0, 5, 8]} />
      </section>
      <section className="stories chapter" id="services">
        <p className="eyebrow">Services</p>
        <Heading>How we bring your brand to life.</Heading>
        <div className="pairs">
          {services.map((s, i) => (
            <Reveal key={s.id}>
              <Link className="story" href={s.href}>
                <div>
                  {i === 0 ? (
                    <Ribbon cards={[5, 2, 1]} />
                  ) : (
                    <Art id={i === 1 ? 13 : 14} />
                  )}
                </div>
                <h3 className="type-card">{s.title}</h3>
                <p>{s.tagline}</p>
                <span>{s.ctaLabel} ↗</span>
              </Link>
            </Reveal>
          ))}
          <Reveal>
            <div className="story">
              <Video aria-hidden="true" />
              <Heading as="h3" variant="subheading">
                Video for your campaign.
              </Heading>
              <p>
                Need motion for a website or social launch? Include video in
                your project brief.
              </p>
              <Button href="/contact" variant="on-dark">
                Discuss video
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
      <ProcessRail />
      <Symbols />
      <div className="gallery" aria-hidden="true">
        {[14, 10, 3, 7, 6, 1, 5, 9, 13, 4, 12, 0, 8, 11, 15].map((id) => (
          <Art id={id} key={id} />
        ))}
      </div>
      <section className="options chapter">
        <div>
          <p className="eyebrow">Project planning</p>
          <Heading>Where to start</Heading>
          <p>
            Choose a service to see what’s included. We’ll agree on scope,
            timing and cost after reviewing your brief.
          </p>
        </div>
        <div>
          {services.map((s) => (
            <Link key={s.id} href={s.href}>
              <span className="type-card">{s.title}</span>
              {s.highlights[0]} ↗
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
export default function HomePage() {
  return (
    <div className="editorial">
      <Intro />
      <section className="feature chapter">
        <Reveal>
          <p className="eyebrow">Studio highlights</p>
          <Heading>Explore our services.</Heading>
        </Reveal>
        <Spotlight />
      </section>
      <section className="capabilities chapter">
        <Heading variant="subheading">What we make.</Heading>
        <div>
          {services
            .flatMap((s) => s.highlights.slice(1, 3))
            .map((h) => (
              <span key={h}>{h}</span>
            ))}
        </div>
      </section>
      <Studio />
      <SelectedWorkSection />
      <Chapters />
      <TestimonialsSection />
      <FAQAccordionSection items={homeFaqs} title="Project FAQs" />
      <div className="lime" aria-hidden="true">
        <div>
          Branding <Art id={3} /> Websites <Art id={5} /> Digital marketing{" "}
          <Art id={10} /> Video <Art id={7} />
        </div>
        <Symbols />
      </div>
      <div className="closing">
        <section data-surface="dark">
          <Art id={8} />
          <Heading>Let’s talk about your project.</Heading>
          <Button href="/contact" variant="on-dark">
            Start a project
          </Button>
        </section>
        <section>
          <Art id={9} />
          <Heading>Meet Beyond One.</Heading>
          <Button href="/about">About the studio</Button>
        </section>
      </div>
    </div>
  );
}

