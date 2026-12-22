import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "@/components/ui/SiteImage";
import { Heading } from "@/components/ui/Heading";
import { Button, TextLink } from "@/components/ui/Button";
import { PrintReel } from "./PrintReel";
import styles from "./BrandArc.module.css";

const prints = [6, 10, 3, 1, 2, 8, 5, 0, 11, 12, 7, 9, 13, 4, 15, 14];

export function BrandArc({ branding = false }: { branding?: boolean }) {
  return (
    <div className={styles.intro}>
      <p className={`studio-kicker ${styles.label}`}>
        {branding ? "Branding & logo design" : "What we provide"}
      </p>
      <Heading
        as={branding ? "h1" : "h2"}
        variant={branding ? "hero" : "section"}
        className={styles.title}
        id={branding ? "service-hero-heading" : "services-heading"}
      >
        You bring the idea. <span>We build the brand.</span>
      </Heading>
      <p className={`type-lead ${styles.lead}`}>
        {branding
          ? "We turn what makes your business different into a logo, a colour palette and a visual language your team can use every day."
          : "From your logo to your website and first campaign, we design the details that help people recognise you."}
      </p>
      <div className={styles.links}>
        <Button href={branding ? "/contact?service=branding" : "/contact"}>
          {branding ? "Discuss branding" : "Start a project"}
          <ArrowUpRight size={17} aria-hidden="true" />
        </Button>
        <TextLink
          href={branding ? "#deliverables-heading" : "#capabilities"}
          withArrow={false}
        >
          {branding ? "What’s included" : "Explore services"}
        </TextLink>
      </div>
      <PrintReel>
        {prints.map((id, i) => (
          <span
            key={i}
            style={
              { "--offset": i - Math.floor(prints.length / 2) } as CSSProperties
            }
          >
            <Image
              src={`/editorial/reel-${id}.webp`}
              alt=""
              width={309}
              height={309}
              unoptimized
              loading={branding ? "eager" : "lazy"}
            />
          </span>
        ))}
      </PrintReel>
    </div>
  );
}
