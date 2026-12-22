import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "@/components/ui/SiteImage";
import { BRAND } from "@/lib/brand";
import { ProjectPlanner } from "./ProjectPlanner";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./CTASection.module.css";

interface CTASectionProps {
  projectPicker?: boolean;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  headingId?: string;
}

const TOP_STRIP = [
  { src: "/editorial/0.webp", shift: 5 },
  { src: "/editorial/1.webp", shift: -7 },
  { src: "/editorial/2.webp", shift: 9 },
  { src: "/editorial/3.webp", shift: -4 },
  { src: "/editorial/4.webp", shift: -10 },
  { src: "/editorial/5.webp", shift: -6 },
  { src: "/editorial/6.webp", shift: 5 },
  { src: "/editorial/7.webp", shift: -3 },
  { src: "/editorial/8.webp", shift: -8 },
] as const;

const BOTTOM_STRIP = [
  { src: "/editorial/9.webp", shift: 6 },
  { src: "/editorial/10.webp", shift: -6 },
  { src: "/editorial/11.webp", shift: 8 },
  { src: "/editorial/12.webp", shift: 3 },
  { src: "/editorial/13.webp", shift: 9 },
  { src: "/editorial/14.webp", shift: 4 },
  { src: "/editorial/15.webp", shift: -7 },
  { src: "/editorial/wall-0.webp", shift: -3 },
  { src: "/editorial/wall-2.webp", shift: -9 },
] as const;

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: readonly { src: string; shift: number }[];
  reverse?: boolean;
}) {
  return (
    <div className={styles.rail} aria-hidden="true">
      <div
        className={`${styles.track} ${reverse ? styles.reverse : styles.forward}`}
      >
        {[0, 1].map((dup) => (
          <div key={dup} className={styles.group}>
            {items.map((item, i) => (
              <div
                key={`${dup}-${i}`}
                className={styles.tile}
                style={{ "--shift": `${item.shift}px` } as CSSProperties}
              >
                <Image
                  src={item.src}
                  alt=""
                  width={160}
                  height={160}
                  unoptimized
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CTASection({
  title,
  projectPicker = false,
  description,
  primaryLabel = "Let’s connect",
  primaryHref = "/contact",
  headingId = "closing-cta-heading",
}: CTASectionProps) {
  return (
    <section
      id={projectPicker ? "planning" : undefined}
      className={styles.band}
      aria-labelledby={headingId}
    >
      <MarqueeRow items={TOP_STRIP} />

      <Reveal className={styles.center}>
        <div className={styles.badge} aria-hidden="true">
          <Image
            src={BRAND.logoSrc}
            width={BRAND.logoWidth}
            height={BRAND.logoHeight}
            className="studio-mark"
            unoptimized
            alt=""
          />
        </div>

        <Heading id={headingId} className={styles.title}>
          {title ? (
            title
          ) : (
            <>
              <span className={styles.lineTop}>This is our story.</span>
              <span className={styles.lineAccent}>Let’s make yours.</span>
            </>
          )}
        </Heading>

        {description ? (
          <p className={`type-lead ${styles.desc}`}>{description}</p>
        ) : (
          <p className={styles.sub}>
            Bring a clear brief or an early idea. We’ll help shape the identity,
            website and campaigns around it.
          </p>
        )}

        {projectPicker ? (
          <ProjectPlanner buttonLabel={primaryLabel} tone="light" />
        ) : (
          <div className={styles.ctaWrap}>
            <Button href={primaryHref} variant="primary">
              {primaryLabel}
              <ArrowUpRight aria-hidden size={18} />
            </Button>
          </div>
        )}
      </Reveal>

      <MarqueeRow items={BOTTOM_STRIP} reverse />
    </section>
  );
}
