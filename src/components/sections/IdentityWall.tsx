"use client";

import { useEffect, useRef } from "react";
import Image from "@/components/ui/SiteImage";
import { BRAND } from "@/lib/brand";
import styles from "./IdentityWall.module.css";

const TILES = [
  { id: 0, ox: -22, oy: -20 },
  { id: 7, ox: -8, oy: -26 },
  { id: 1, ox: 8, oy: -26 },
  { id: 2, ox: 22, oy: -20 },
  { id: 5, ox: -24, oy: 0 },
  { id: 3, ox: 24, oy: 0 },
  { id: 6, ox: -20, oy: 24 },
  { id: 4, ox: 0, oy: 28 },
  { id: 8, ox: 20, oy: 24 },
];

export function IdentityWall() {
  const wallRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wallRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      el.style.setProperty("--p", "1");
      return;
    }

    let frame = 0;

    function update() {
      frame = 0;
      const node = wallRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      // Smooth 0 → 1 progress: starts as top reaches 92% of viewport,
      // completes cleanly as center settles around mid-viewport.
      const start = vh * 0.92;
      const end = vh * 0.16;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const clamped = Math.min(1, Math.max(0, raw));
      // Cubic ease-out for a weighted, cinematic zoom-out landing
      const eased = 1 - Math.pow(1 - clamped, 3);
      node.style.setProperty("--p", eased.toFixed(4));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      ref={wallRef}
      className={styles.wall}
      id="identity"
      aria-hidden="true"
      style={{ "--p": 1 } as React.CSSProperties}
    >
      <div className={styles.spotlight} />

      <div className={styles.markWrap}>
        <Image
          src={BRAND.logoSrc}
          width={BRAND.logoWidth}
          height={BRAND.logoHeight}
          alt=""
          unoptimized
          className={`${styles.mark} studio-mark`}
        />
      </div>

      {TILES.map(({ id, ox, oy }) => (
        <div
          key={id}
          className={styles.window}
          style={
            {
              "--ox": `${ox}%`,
              "--oy": `${oy}%`,
            } as React.CSSProperties
          }
        >
          <Image
            alt=""
            width={414}
            height={414}
            src={`/editorial/wall-${id}.webp`}
            unoptimized
          />
        </div>
      ))}
    </div>
  );
}
