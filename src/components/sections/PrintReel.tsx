"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./BrandArc.module.css";

export function PrintReel({ children }: { children: ReactNode }) {
  const reel = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const node = reel.current!;
    const observer = new IntersectionObserver(([entry]) => {
      node.toggleAttribute("data-in-view", entry.isIntersecting);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={reel} className={styles.reel} data-paused={paused}>
      <div className={styles.arc} aria-hidden="true">
        {children}
      </div>
      <button
        type="button"
        className={styles.toggle}
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play image reel" : "Pause image reel"}
      >
        {paused ? (
          <Play size={16} aria-hidden />
        ) : (
          <Pause size={16} aria-hidden />
        )}
      </button>
    </div>
  );
}
