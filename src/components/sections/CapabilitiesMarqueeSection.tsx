import { Check, Circle, Pause, Play } from "lucide-react";
import { capabilities } from "@/content/partnership";
import { site } from "@/config/site";
import styles from "./CTASection.module.css";

export function CapabilitiesMarqueeSection() {
  return (
    <div className={styles.marquee}>
      <p>From a first sketch to a live campaign</p>
      <label>
        <input
          type="checkbox"
          aria-label="Pause capability animation"
          className="sr-only"
        />
        <Pause aria-hidden size={16} />
        <Play aria-hidden size={16} />
      </label>
      <div className={styles.belt}>
        {[Circle, Check].map((Icon, i) => (
          <div className={styles.mask} key={i} aria-hidden={i === 1}>
            <div className="beyond-marquee-track">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className={styles.strip}
                  aria-hidden={copy === 1}
                >
                  {capabilities.map((item) => (
                    <span key={item}>
                      <Icon size={16} aria-hidden />
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
        <strong aria-hidden>{site.name}</strong>
      </div>
    </div>
  );
}
