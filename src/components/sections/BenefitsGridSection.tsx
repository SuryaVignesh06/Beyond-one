import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import styles from "./BenefitsGridSection.module.css";

const WHY_ITEMS = [
  {
    id: "impact",
    title: "Impact-Driven Solutions",
    description:
      "Every identity, site and campaign is shaped around your audience and business goals.",
  },
  {
    id: "delivery",
    title: "Reliable Delivery",
    description:
      "Clear milestones and staged reviews keep projects moving steadily toward launch.",
  },
  {
    id: "pricing",
    title: "Transparent Scoping",
    description:
      "Honest project estimates agreed upfront around what your team actually needs.",
  },
  {
    id: "problem-solvers",
    title: "Creative Problem Solvers",
    description:
      "We connect strategy, visual craft and frontend engineering to solve real friction.",
  },
  {
    id: "collaboration",
    title: "Seamless Collaboration",
    description:
      "Clear communication and visible work-in-progress feedback at every stage.",
  },
  {
    id: "direct",
    title: "One Focused Studio",
    description:
      "Work directly with one connected creative team rather than juggling separate vendors.",
  },
] as const;

/**
 * Original duotone editorial spot illustrations (crisp dark ink strokes + soft cobalt/emerald accents)
 * styled after the airy centered rhythm of the owner's 4th reference image.
 */
function SpotIllustration({ id }: { id: string }) {
  return (
    <svg
      className={styles.art}
      viewBox="0 0 88 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {id === "impact" ? (
        <>
          <circle cx="42" cy="40" r="20" fill="#1fa376" opacity="0.92" />
          <circle cx="42" cy="40" r="20" stroke="#161816" strokeWidth="1.8" />
          <ellipse cx="42" cy="40" rx="10" ry="20" stroke="#161816" strokeWidth="1.5" />
          <path d="M22 40H62M26 30H58M26 50H58" stroke="#161816" strokeWidth="1.4" />
          <circle cx="62" cy="54" r="9" fill="#ffffff" stroke="#161816" strokeWidth="1.8" />
          <path d="M58.5 54.5L61 57L66 51.5" stroke="#07513f" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 18H44V27H32L28 30V18Z" fill="#d8f5ea" stroke="#161816" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M33 22.5H39" stroke="#07513f" strokeWidth="1.7" strokeLinecap="round" />
        </>
      ) : null}

      {id === "delivery" ? (
        <>
          <path d="M44 10C49 18 52 28 52 38H36C36 28 39 18 44 10Z" fill="#f47722" stroke="#161816" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="44" cy="28" r="3.5" fill="#fff4eb" stroke="#161816" strokeWidth="1.6" />
          <path d="M36 33L29 40L36 40M52 33L59 40L52 40" fill="#ffd8bc" stroke="#161816" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M41 38L44 48L47 38" fill="#ffd166" stroke="#161816" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M24 62V49M24 55H31M64 62V49M64 55H57" stroke="#161816" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="45" r="3.5" fill="#161816" />
          <circle cx="64" cy="45" r="3.5" fill="#161816" />
          <path d="M18 63H70" stroke="#161816" strokeWidth="1.6" strokeLinecap="round" />
        </>
      ) : null}

      {id === "pricing" ? (
        <>
          <circle cx="31" cy="27" r="12" fill="#fff8d6" stroke="#161816" strokeWidth="1.8" />
          <path d="M31 20V27L36 30" stroke="#b47b00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M41 35C44 33 52 33 55 35L61 58C62 61 59 64 56 64H40C37 64 34 61 35 58L41 35Z" fill="#f5b700" stroke="#161816" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M41 35L38 28H58L55 35" fill="#ffd85e" stroke="#161816" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M48 44V56M44.5 47.5C44.5 45.8 46 44.5 48 44.5C50 44.5 51.5 45.8 51.5 47.5C51.5 49.8 44.5 49.8 44.5 52.5C44.5 54.2 46 55.5 48 55.5C50 55.5 51.5 54.2 51.5 52.5" stroke="#161816" strokeWidth="1.8" strokeLinecap="round" />
        </>
      ) : null}

      {id === "problem-solvers" ? (
        <>
          <rect x="20" y="16" width="32" height="19" rx="5" fill="#e6efff" stroke="#161816" strokeWidth="1.7" />
          <path d="M26 24H46M26 29H39" stroke="#2f5bea" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="44" y="32" width="26" height="18" rx="5" fill="#3b6cf6" stroke="#161816" strokeWidth="1.7" />
          <path d="M51 41L55 45L63 37" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="30" cy="52" r="5" fill="#161816" />
          <path d="M21 65C22 59 38 59 39 65" fill="#c9d8ff" stroke="#161816" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M62 20L66 16M67 24H71" stroke="#f47722" strokeWidth="1.9" strokeLinecap="round" />
        </>
      ) : null}

      {id === "collaboration" ? (
        <>
          <rect x="22" y="18" width="22" height="22" rx="4" fill="#f1ebff" stroke="#161816" strokeWidth="1.8" />
          <rect x="44" y="18" width="22" height="22" rx="4" fill="#7048d8" stroke="#161816" strokeWidth="1.8" />
          <rect x="22" y="40" width="22" height="22" rx="4" fill="#a486f5" stroke="#161816" strokeWidth="1.8" />
          <rect x="44" y="40" width="22" height="22" rx="4" fill="#ffffff" stroke="#161816" strokeWidth="1.8" />
          <circle cx="44" cy="29" r="4" fill="#f1ebff" stroke="#161816" strokeWidth="1.6" />
          <circle cx="33" cy="40" r="4" fill="#a486f5" stroke="#161816" strokeWidth="1.6" />
          <path d="M51 51L54 54L60 48" stroke="#07513f" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : null}

      {id === "direct" ? (
        <>
          <circle cx="41" cy="41" r="20" fill="#ffe3ee" stroke="#161816" strokeWidth="1.8" />
          <circle cx="41" cy="41" r="13.5" fill="#d6336c" stroke="#161816" strokeWidth="1.7" />
          <circle cx="41" cy="41" r="6.5" fill="#ffffff" stroke="#161816" strokeWidth="1.7" />
          <circle cx="41" cy="41" r="2.6" fill="#161816" />
          <path d="M41 41L66 16" stroke="#161816" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M60 16H66V22" stroke="#161816" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M55 48L62 55" stroke="#f47722" strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : null}
    </svg>
  );
}

export function BenefitsGridSection() {
  return (
    <section
      className={styles.band}
      aria-labelledby="benefits-heading"
      id="why"
    >
      <div className={styles.rails}>
        <div className={styles.intro}>
          <Heading id="benefits-heading">Why Choose Beyond One?</Heading>
          <p className="type-lead">
            Discover the advantages of partnering with a creative studio built
            for clear direction and cohesive work:
          </p>
        </div>

        <div className={styles.grid}>
          {WHY_ITEMS.map((item, i) => (
            <Reveal key={item.id} className={styles.item} delay={(i % 3) * 70}>
              <SpotIllustration id={item.id} />
              <Heading as="h3" variant="card" className={styles.title}>
                {item.title}
              </Heading>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>

        <div className={styles.actionRow}>
          <Button href="/contact">Start a project</Button>
        </div>
      </div>
    </section>
  );
}
