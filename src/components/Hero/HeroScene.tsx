"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// Lazy-load WebGL hero scenes outside the SSR critical path so first paint is instant
const CloudSky = dynamic(() => import("@/components/originkit/ui/cloud-sky"), {
  ssr: false,
});

const GlimmerVale = dynamic(
  () => import("@/components/originkit/ui/glimmer-vale"),
  { ssr: false },
);

/**
 * Viewport-aware WebGL stage:
 * - Instant CSS sky+meadow gradient paints at 0ms while WebGL initializes
 * - Automatically unmounts both WebGL contexts when scrolled below the hero
 *   (or when tab is hidden), freeing GPU framebuffers & RAM immediately
 * - Sky stays completely non-interactive; land remains cursor-interactive
 */
export function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    let inView = true;
    let tabVisible = !document.hidden;

    const sync = () => {
      setActive(inView && tabVisible);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;
        sync();
      },
      { threshold: 0, rootMargin: "120px 0px" },
    );
    observer.observe(el);

    const onVisibility = () => {
      tabVisible = !document.hidden;
      sync();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div ref={hostRef} aria-hidden="true" className="absolute inset-0 z-0">
      {/* Instant zero-RAM CSS backdrop while WebGL mounts or hero is offscreen */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #04295e 0%, #1d6ec2 42%, #4a9ae6 62%, #196827 72%, #071f0e 100%)",
        }}
      />

      {active ? (
        <>
          {/* Layer 0: Cloud Sky — calm, non-interactive, lightweight settings */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <CloudSky
              background="#04295e"
              baseColor="#4a9ae6"
              accentColor="#ffffff"
              density={52}
              speed={14}
              size={122}
              clouds={{
                softness: 165,
                shadow: 50,
                cirrus: 30,
              }}
              sun={{
                x: 20,
                y: 78,
                glow: "rgba(232, 245, 255, 0.85)",
              }}
              pointer={{
                wind: 0,
                parallax: 0,
                damping: 20,
              }}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                minWidth: 0,
                minHeight: 0,
                pointerEvents: "none",
              }}
            />
          </div>

          {/* Layer 10: Glimmer Vale meadow — cursor-interactive land, lean RAM profile */}
          <div
            className="hero-meadow-settle absolute inset-x-0 top-[14%] z-10 h-full"
            style={{
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 31%, rgba(0,0,0,0.45) 36%, rgba(0,0,0,1) 42%, rgba(0,0,0,1) 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 31%, rgba(0,0,0,0.45) 36%, rgba(0,0,0,1) 42%, rgba(0,0,0,1) 100%)",
            }}
          >
            <GlimmerVale
              speed={12}
              scale={102}
              density={40}
              sparkle={26}
              background="#071f0e"
              skyTop="#04295e"
              skyHorizon="#4a9ae6"
              advanced={{
                loopSec: 22,
                waveHeight: 10,
                waveLength: 85,
                sway: 18,
                bob: 2,
                hover: 85,
                skyMid: "#1e6cc4",
                horizonGlow: "#e2f5d8",
                horizonGlowStrength: 28,
                hillShadow: "#0b2e13",
                slopeDeep: "#145c22",
                slopeColor: "#2f9b3a",
                crestColor: "#c8f279",
                glowColor: "#e6f7d2",
                glowStrength: 32,
                crestBright: 88,
                slopeBright: 118,
                prismShare: 10,
                hotspotStrength: 40,
                petalColor: "#ffffff",
                petalTip: "#ffd4df",
                flowerCore: "#f47722",
                flowerSize: 122,
                flowerBlur: 80,
                fringe: 22,
                grassCount: 220,
                midCount: 120,
                bokehCount: 55,
                glintCount: 8,
                grain: 6,
                vignette: 0,
              }}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                minWidth: 0,
                minHeight: 0,
              }}
            />
          </div>
        </>
      ) : null}
    </div>
  );
}
