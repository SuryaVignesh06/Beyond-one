import Link from "next/link";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import Image from "@/components/ui/SiteImage";
import { BRAND } from "@/lib/brand";
import {
  serviceChapters,
  servicePrints,
  getServiceById,
  deliverableId,
} from "@/content/services";
import styles from "./ServiceDirectory.module.css";

function Artwork({ name }: { name: string }) {
  if (name === "mark")
    return (
      <Image
        src={BRAND.logoSrc}
        unoptimized
        className="studio-mark"
        width={BRAND.logoWidth}
        height={BRAND.logoHeight}
        alt=""
      />
    );
  if (name === "palette")
    return (
      <>
        <b>Aa</b>
        <i />
        <i />
        <i />
      </>
    );
  if (name === "code")
    return (
      <svg viewBox="0 0 90 66">
        {Array.from({ length: 10 }, (_, i) => (
          <path
            key={i}
            d={`M${9 + (i % 4) * 4} ${10 + i * 5}h10 m3 0h${10 + (((i + 1) * 13) % 31)}`}
            strokeWidth="2.5"
            stroke={["var(--apricot)", "var(--lime)", "var(--paper)"][i % 3]}
          />
        ))}
      </svg>
    );
  if (name === "search")
    return (
      <svg viewBox="0 0 90 66">
        <rect x="8" y="10" width="74" height="13" fill="var(--paper)" rx="7" />
        <path d="M12 33h34M12 49h44" stroke="var(--electric)" strokeWidth="3" />
        <path
          d="M25 16h40M12 39h68M12 55h60"
          stroke="var(--color-control-border)"
          strokeWidth="2"
        />
        <circle
          cx="16"
          cy="16"
          r="2.5"
          fill="none"
          stroke="var(--color-text)"
        />
      </svg>
    );
  if (name === "feed")
    return (
      <>
        {[6, 11, 9, 5, 13, 15].map((i) => (
          <Image
            key={i}
            src={"/editorial/" + i + ".webp"}
            width={307}
            height={307}
            sizes="40px"
            alt=""
          />
        ))}
      </>
    );
  const src =
    name === "site"
      ? "/studio/site-preview.webp"
      : "/editorial/" + (name === "play" ? "wall-2" : name) + ".webp";
  return <Image src={src} width={192} height={144} sizes="96px" alt="" />;
}
export function ServiceDirectory() {
  return (
    <section
      className={styles.directory}
      id="capabilities"
      aria-labelledby="capabilities-heading"
    >
      <div className={styles.intro}>
        <p className="studio-kicker">What we can make together</p>
        <Heading id="capabilities-heading">
          From a first impression to a first enquiry.
        </Heading>
      </div>
      <ol className={styles.chapters}>
        {serviceChapters.map(({ service, headline, copy }, i) => {
          const item = getServiceById(service);
          return (
            <li key={service}>
              <Reveal className={styles.chapter}>
                <div className={styles.story}>
                  <span className="type-meta">
                    0{i + 1} / {item.title}
                  </span>
                  <Heading as="h3" variant="subheading">
                    {headline}
                  </Heading>
                  <p>{copy}</p>
                </div>
                <svg
                  className={styles.trail}
                  viewBox="0 0 128 88"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden
                >
                  <path
                    d={
                      [
                        "M4 68C93 69 59 -1 39 32C19 65 93 86 119 23",
                        "M5 31C16 5 74 2 77 32C81 72 31 67 51 40C70 17 89 77 119 65",
                        "M4 61C33 70 67 8 79 30C92 57 28 63 56 35C70 21 101 37 121 19",
                      ][i]
                    }
                    strokeDasharray=".5 6"
                  />
                  <path
                    d={
                      [
                        "M105 28L121 19L122 37",
                        "M108 54L122 65L109 77",
                        "M107 15L123 18L118 34",
                      ][i]
                    }
                  />
                </svg>
                <ul>
                  {servicePrints
                    .filter((print) => print.service === service)
                    .map(({ label, index, artwork, detail }) => (
                      <li key={label}>
                        <Link
                          href={
                            item.href +
                            "#" +
                            deliverableId(item.deliverables[index].title)
                          }
                        >
                          <span className={styles.pair} aria-hidden>
                            <span>
                              <Artwork name={artwork} />
                            </span>
                            <span data-art={detail}>
                              <Artwork name={detail} />
                            </span>
                          </span>
                          {label}
                        </Link>
                      </li>
                    ))}
                </ul>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
