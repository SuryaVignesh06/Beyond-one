import type { ReactNode } from "react";

type SectionSurface = "canvas" | "surface" | "dark";
type SectionSpacing = "default" | "compact" | "hero";

interface SectionProps {
  id?: string;
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  ariaLabelledBy?: string;
}

const surfaceClasses: Record<SectionSurface, string> = {
  canvas: "bg-canvas text-ink",
  surface: "bg-surface text-ink",
  dark: "surface-dark bg-brand-deep text-on-dark",
};

const spacingClasses: Record<SectionSpacing, string> = {
  hero: "paper-hero pt-12 pb-16 md:pt-16 md:pb-20 lg:pt-20 lg:pb-28",
  compact: "py-12 md:py-16 lg:py-20",
  default: "py-14 md:py-20 lg:py-28 xl:py-32",
};

export function Section({
  id,
  surface = "canvas",
  spacing = "default",
  className = "",
  children,
  ariaLabel,
  ariaLabelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      data-surface={surface === "dark" ? "dark" : "light"}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={`${surfaceClasses[surface]} ${spacingClasses[spacing]} ${className}`.trim()}
    >
      {children}
    </section>
  );
}
