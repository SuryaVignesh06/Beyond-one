"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/lib/brand";

export function HeroContent() {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const el = buttonRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = event.clientX - cx;
    const dy = event.clientY - cy;
    const distance = Math.hypot(dx, dy);

    if (distance < rect.width / 2 + 40) {
      setOffset({
        x: Math.max(-6, Math.min(6, dx * 0.14)),
        y: Math.max(-6, Math.min(6, dy * 0.2)),
      });
    } else if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  }

  function handleMouseLeave() {
    setOffset({ x: 0, y: 0 });
  }

  return (
    <div className="pointer-events-none relative z-20 flex h-full flex-col items-center px-6 pt-[22vh] text-center md:pt-[20vh]">
      <h1
        className="font-hero-script max-w-[1040px] text-balance text-white"
        style={{
          fontSize: "clamp(42px, 6.8vw, 88px)",
          lineHeight: 1.08,
          letterSpacing: "0em",
          textShadow: "0 2px 28px rgba(0, 20, 70, 0.5)",
        }}
      >
        <span className="hero-write-line-1 block">{BRAND.headline[0]}</span>
        <span className="hero-write-line-2 block">{BRAND.headline[1]}</span>
      </h1>

      <p
        className="hero-subtext-enter mt-7 max-w-[300px] text-[15px] leading-[1.45] font-normal text-white/92 sm:max-w-[390px] md:mt-9"
        style={{
          textShadow: "0 1px 16px rgba(0, 16, 52, 0.55)",
        }}
      >
        {BRAND.subtext}
      </p>

      <div
        className="hero-cta-enter pointer-events-auto mt-7 inline-flex items-center justify-center p-4"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <Link
          ref={buttonRef}
          href={BRAND.heroButton.href}
          className="group inline-flex h-[42px] w-full max-w-[280px] items-center justify-between gap-3 rounded-full bg-white pr-[6px] pl-[16px] text-[14.5px] font-medium text-[var(--hero-pill-text)] transition-all duration-200 ease-[var(--ease-studio)] hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white sm:w-auto"
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
            boxShadow: "0 8px 28px rgba(0, 18, 56, 0.3)",
          }}
        >
          <span className="whitespace-nowrap">{BRAND.heroButton.label}</span>
          <span
            aria-hidden="true"
            className="inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-brand-deep text-white transition-all duration-200 ease-[var(--ease-studio)] group-hover:translate-x-[3px] group-hover:bg-accent group-hover:text-ink"
          >
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
          </span>
        </Link>
      </div>
    </div>
  );
}
