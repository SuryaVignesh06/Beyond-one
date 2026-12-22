"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
export function Journey({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = root.current!;
    const start = el.querySelector<HTMLElement>("[data-start]");
    const end = el.querySelector<HTMLElement>("[data-end]");
    if (!start || !end) return;
    const steps = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
    const header = document.querySelector("header");
    const media = matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    function paint() {
      frame = 0;
      if (!media.matches || !start || !end) return;
      const headerHeight = header?.offsetHeight ?? 0;
      const target =
        steps[0]?.getBoundingClientRect() ?? end.getBoundingClientRect();
      if (steps.length) {
        const middle = (innerHeight + headerHeight) / 2;
        const centers = steps.map((step, i) => {
          const rect = i === 0 ? target : step.getBoundingClientRect();
          return Math.abs(rect.top + rect.height / 2 - middle);
        });
        const current = centers.indexOf(Math.min(...centers));
        el.setAttribute("data-scene", String(current));
        steps.forEach((step, index) =>
          step.parentElement?.toggleAttribute(
            "data-current",
            index === current,
          ),
        );
      }
      const a = start.getBoundingClientRect(),
        b = end.getBoundingClientRect();
      // The phone stays pinned, so measure its scroll destination from the accompanying text.
      const distance = target.top + target.height / 2 - a.top - a.height / 2;
      const isFan = start.hasAttribute("data-fan");
      const scrolled = headerHeight - el.getBoundingClientRect().top;
      // Complete the handoff as the first caption reaches viewport centre,
      // including on tall tablet screens where the hero is shorter.
      const arrival =
        scrolled +
        target.top +
        target.height / 2 -
        (innerHeight + headerHeight) / 2;
      const progress = isFan
        ? clamp(scrolled / Math.max(arrival, 1))
        : clamp((innerHeight * 0.55 - a.top - a.height / 2) / distance);
      const fold = isFan ? clamp(progress * 2.8) : progress,
        open = isFan ? clamp((progress - 0.47) / 0.53) : progress;
      start.style.setProperty("--fold", String(fold));
      start.style.setProperty("--open", String(open));
      const travel =
        distance * progress +
        (b.top + b.height / 2 - target.top - target.height / 2) * open;
      start.style.setProperty("--travel", travel + "px");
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
      if (!media.matches) start?.removeAttribute("style");
      schedule();
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    window.addEventListener("resize", schedule);
    media.addEventListener("change", reset);
    window.addEventListener("scroll", schedule, { passive: true });
    reset();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", reset);
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div ref={root}>{children}</div>;
}
