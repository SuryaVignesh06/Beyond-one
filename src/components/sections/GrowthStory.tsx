import type { CSSProperties } from "react";
import { getServiceById } from "@/content/services";
import { Heading } from "@/components/ui/Heading";
import { TextLink } from "@/components/ui/Button";
import { StudioMockup } from "@/components/ui/StudioMockup";
import styles from "./GrowthStory.module.css";

const scenes = [
  {
    visual: "social",
    tone: "green",
    label: "Instagram",
    title: "Every brand starts with",
    accent: "a single scroll.",
    body: "Someone discovers your Reel, then taps through to your profile. We craft the posts, stories and short videos that make them stop and follow.",
    link: "Plan your social content",
    href: "/contact?service=digital-marketing",
  },
  {
    visual: "web",
    tone: "electric",
    label: "Website design",
    title: "Turn curiosity into",
    accent: "a lasting visit.",
    body: "They follow the link in your bio. We design and build a fast, mobile-friendly website that explains what you offer and makes reaching out effortless.",
    link: "Explore websites",
    href: getServiceById("websites").href,
  },
  {
    visual: "campaign",
    tone: "tangerine",
    label: "Digital marketing",
    title: "Give every visitor a reason",
    accent: "to come back.",
    body: "We build focused campaigns around what your audience values, measure which creative drives real enquiries, and sharpen the next round.",
    link: "Explore digital marketing",
    href: getServiceById("digital-marketing").href,
  },
] as const;

export function GrowthStory() {
  return (
    <section
      className={styles.section}
      id="growth"
      aria-label="From Instagram to enquiry"
    >
      <div className={styles.grid}>
        {scenes.map(
          ({ visual, tone, label, title, accent, body, link, href }, i) => (
            <article
              key={visual}
              className={styles.scene}
              data-tone={tone}
              style={{ "--row": i + 1 } as CSSProperties}
            >
              <div className={styles.captionWrap}>
                <div className={styles.caption}>
                  <p className={styles.kicker}>
                    <i aria-hidden="true" />
                    <span>
                      0{i + 1} / {label}
                    </span>
                  </p>
                  <Heading>
                    {title} <span>{accent}</span>
                  </Heading>
                  <p className={`type-lead ${styles.desc}`}>{body}</p>
                  <TextLink href={href} className={styles.link}>
                    {link}
                  </TextLink>
                </div>
              </div>

              <div className={styles.cardStep} data-step={i}>
                <StudioMockup visual={visual} markEnd={i === 0} />
              </div>
            </article>
          ),
        )}
      </div>
    </section>
  );
}
