"use client";

import { useState } from "react";
import { ArrowRight, Check, Undo2 } from "lucide-react";
import Image from "@/components/ui/SiteImage";
import { BRAND } from "@/lib/brand";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./ChallengesSection.module.css";

interface ChallengeItem {
  id: string;
  title: string;
  issue: string;
  answer: string;
}

const CHALLENGES: ChallengeItem[] = [
  {
    id: "presence",
    title: "Outdated Digital Presence",
    issue: "An outdated website turns away potential clients before they read what you do.",
    answer: "We design fast, responsive pages structured clearly around your offer and enquiry path.",
  },
  {
    id: "expertise",
    title: "Fragmented Creative Support",
    issue: "Juggling separate freelancers slows down every launch and creates mixed messages.",
    answer: "Work with one focused studio aligning strategy, identity, websites and campaigns.",
  },
  {
    id: "processes",
    title: "Disconnected Workflows",
    issue: "Manual handoffs and repeated briefs waste time between design and launch.",
    answer: "One shared brief, clear milestone reviews and organized final files ready to use.",
  },
  {
    id: "branding",
    title: "Inconsistent Branding",
    issue: "Your brand looks different across platforms, weakening trust and recognition.",
    answer: "We build shared typography, color rules and visual templates your whole team uses.",
  },
  {
    id: "visibility",
    title: "Low Online Visibility",
    issue: "Great work stays buried when your site lacks clear structure and search foundations.",
    answer: "Semantic pages, clear headings and campaign creative aligned to buyer intent.",
  },
  {
    id: "demands",
    title: "Ever-Changing Demands",
    issue: "Your business evolves while rigid templates and old assets fail to keep pace.",
    answer: "Flexible modular design systems built to grow smoothly with new offers.",
  },
];

function ChallengeVisual({ id }: { id: string }) {
  if (id === "presence") {
    return (
      <div className={styles.phoneFan} aria-hidden>
        <div className={`${styles.phoneMini} ${styles.phoneLeft}`}>
          <div className={styles.phoneScreen}>
            <div className={styles.phoneScreenImg}>
              <Image
                src="/editorial/1.webp"
                alt=""
                fill
                sizes="120px"
                className="object-cover"
              />
            </div>
            <div className={styles.phoneScreenFoot}>
              <i />
              <em />
            </div>
          </div>
        </div>
        <div className={`${styles.phoneMini} ${styles.phoneCenter}`}>
          <b className={styles.phoneNotch} />
          <div className={styles.phoneScreen}>
            <div className={styles.phoneMiniNav}>
              <strong>B1</strong>
              <i />
            </div>
            <div className={styles.phoneScreenImgTall}>
              <Image
                src="/editorial/6.webp"
                alt=""
                fill
                sizes="140px"
                className="object-cover"
              />
            </div>
            <div className={styles.phoneScreenFoot}>
              <span>Launch</span>
            </div>
          </div>
        </div>
        <div className={`${styles.phoneMini} ${styles.phoneRight}`}>
          <div className={styles.phoneScreen}>
            <div className={styles.phoneScreenImg}>
              <Image
                src="/editorial/coral.webp"
                alt=""
                fill
                sizes="120px"
                className="object-cover"
              />
            </div>
            <div className={styles.phoneScreenFoot}>
              <i />
              <em />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "expertise") {
    return (
      <div className={styles.circleMock} aria-hidden>
        <div className={styles.softRing}>
          <strong>One Studio Team</strong>
          <div className={styles.chipRow}>
            <span>Brand</span>
            <span>Web</span>
            <span>Ads</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "processes") {
    return (
      <div className={styles.stackMock} aria-hidden>
        <span className={styles.stackBlur}>Briefs &amp; Assets</span>
        <span className={styles.stackBlur}>Wireframes</span>
        <strong className={styles.stackFocus}>
          <ArrowRight size={14} strokeWidth={2.4} />
          Launch System
          <Check size={13} strokeWidth={2.6} />
        </strong>
        <span className={styles.stackBlur}>Revisions</span>
        <span className={styles.stackBlur}>Handover</span>
      </div>
    );
  }

  if (id === "branding") {
    return (
      <div className={styles.bentoMock} aria-hidden>
        <div className={styles.bentoType}>Aa</div>
        <div className={styles.bentoGrid}>
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className={styles.bentoBars}>
          <i />
          <i />
          <i />
        </div>
        <div className={styles.bentoMark}>B1</div>
      </div>
    );
  }

  if (id === "visibility") {
    return (
      <div className={styles.badgeMock} aria-hidden>
        <div className={styles.glowCard}>
          <Image
            src={BRAND.logoSrc}
            alt=""
            width={BRAND.logoWidth}
            height={BRAND.logoHeight}
            unoptimized
            className="studio-mark"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.browserMock} aria-hidden>
      <div className={styles.browserBar}>
        <i />
        <i />
        <i />
      </div>
      <div className={styles.browserScreen}>
        <Image
          src="/studio/site-preview.webp"
          alt=""
          fill
          sizes="(max-width: 768px) 84vw, 320px"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

function ChallengeCard({ item }: { item: ChallengeItem }) {
  const [pinned, setPinned] = useState(false);
  const [preview, setPreview] = useState(false);
  const solved = pinned || preview;

  return (
    <button
      type="button"
      className={styles.card}
      data-motif={item.id}
      aria-pressed={pinned}
      data-solved={solved}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setPreview(true);
      }}
      onPointerLeave={() => setPreview(false)}
      onClick={() => {
        setPreview(false);
        setPinned(!pinned);
      }}
    >
      <div className={styles.well}>
        <ChallengeVisual id={item.id} />
      </div>

      <div className={styles.body}>
        <div className={styles.badgeRow}>
          <span className={styles.pill}>
            {solved ? "Our approach" : "Problem"}
          </span>
          {pinned ? (
            <Undo2 size={14} className={styles.undo} aria-hidden />
          ) : null}
        </div>

        <span className={styles.title}>{item.title}</span>

        <span className={styles.copy}>
          <span aria-hidden={solved}>{item.issue}</span>
          <span aria-hidden={!solved}>{item.answer}</span>
        </span>
      </div>
    </button>
  );
}

export function ChallengesSection() {
  return (
    <section
      id="challenges"
      className={styles.band}
      aria-labelledby="challenges-heading"
    >
      <div className={styles.rails}>
        <div className={styles.header}>
          <Heading id="challenges-heading">
            The Challenges Modern Brands Face
          </Heading>
          <p className="type-lead">
            Monochrome at rest — hover or tap any card to see our vibrant
            creative approach come alive.
          </p>
        </div>

        <div className={styles.grid}>
          {CHALLENGES.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 60}>
              <ChallengeCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
