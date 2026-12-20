"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "@/components/ui/SiteImage";

import { processSteps } from "@/content/studio";

import { Button } from "@/components/ui/Button";
import { services } from "@/content/services";

export function Journey({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current!;
    const start = el.querySelector<HTMLElement>("[data-start]")!;
    const end = el.querySelector<HTMLElement>("[data-end]")!;
    const media = matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    function paint() {
      frame = 0;
      if (!media.matches) return;
      const a = start.getBoundingClientRect(),
        b = end.getBoundingClientRect();
      const distance = b.top + b.height / 2 - a.top - a.height / 2;
      const isFan = start.hasAttribute("data-fan");
      const progress = clamp(
        (isFan
          ? -el.getBoundingClientRect().top + 76
          : innerHeight * 0.55 - a.top - a.height / 2) / distance,
      );
      const fold = isFan ? clamp(progress * 2.8) : progress,
        open = isFan ? clamp((progress - 0.47) / 0.53) : progress;
      start.style.setProperty("--fold", String(fold));
      start.style.setProperty("--open", String(open));
      start.style.setProperty("--travel", distance * progress + "px");
      start.style.setProperty(
        "--across",
        (b.left + b.width / 2 - a.left - a.width / 2) * open + "px",
      );
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function reset() {
      el.toggleAttribute("data-moving", media.matches);
      if (!media.matches) start.removeAttribute("style");
      schedule();
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    media.addEventListener("change", reset);
    window.addEventListener("scroll", schedule, { passive: true });
    reset();
    return () => {
      observer.disconnect();
      media.removeEventListener("change", reset);
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div ref={root}>{children}</div>;
}
function Arrows({
  label,
  onMove,
}: {
  label: string;
  onMove: (step: number) => void;
}) {
  return (
    <div className="arrows">
      {[-1, 1].map((step) => (
        <button
          type="button"
          key={step}
          onClick={() => onMove(step)}
          aria-label={`${step < 0 ? "Previous" : "Next"} ${label}`}
        >
          {step < 0 ? <ArrowLeft /> : <ArrowRight />}
        </button>
      ))}
    </div>
  );
}

const slides = [
  "/editorial/coral.webp",
  "/studio/service-websites.jpg",
  "/studio/service-marketing.jpg",
];
export function Spotlight() {
  const [index, setIndex] = useState(0);
  const service = services[index];
  return (
    <div className="spotlight">
      <Image
        key={index}
        src={slides[index]}
        fill
        sizes="(max-width: 1440px) 88vw, 1248px"
        alt=""
      />
      <div aria-live="polite">
        <Button variant="on-dark" size="sm" href={service.href}>
          {service.ctaLabel}
        </Button>
      </div>
      <Arrows
        label="service"
        onMove={(step) =>
          setIndex((index + step + slides.length) % slides.length)
        }
      />
    </div>
  );
}
export function ProcessRail() {
  const [index, setIndex] = useState(0);
  const step = processSteps[index];
  return (
    <section id="process" className="rail">
      <div>
        <p className="eyebrow">Our process</p>
        <h2 className="type-section">From brief to launch.</h2>
        <div aria-live="polite">
          <h3 className="type-card">
            {step.number} · {step.title}
          </h3>
          <p>{step.description}</p>
        </div>
        <Arrows
          label="step"
          onMove={(delta) =>
            setIndex(
              (index + delta + processSteps.length) % processSteps.length,
            )
          }
        />
      </div>
      <div className="steps">
        {processSteps.map((item, i) => (
          <button
            type="button"
            key={item.number}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            <Image
              alt=""
              width={307}
              height={307}
              unoptimized
              src={`/editorial/${[15, 5, 3, 11][i]}.webp`}
            />
            {item.title}
          </button>
        ))}
      </div>
    </section>
  );
}

