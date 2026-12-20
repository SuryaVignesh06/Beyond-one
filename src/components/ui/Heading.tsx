import type { ReactNode } from "react";

type HeadingTag = "h1" | "h2" | "h3" | "h4";
type HeadingVariant = "hero" | "section" | "subheading" | "card";

interface HeadingProps {
  as?: HeadingTag;
  variant?: HeadingVariant;
  id?: string;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<HeadingVariant, string> = {
  hero: "type-hero",
  section: "type-section",
  subheading: "type-subheading",
  card: "type-card",
};

export function Heading({
  as: Tag = "h2",
  variant = "section",
  id,
  className = "",
  children,
}: HeadingProps) {
  return (
    <Tag id={id} className={`${variantClasses[variant]} ${className}`.trim()}>
      {children}
    </Tag>
  );
}

interface SectionIntroProps {
  title: string;
  lead?: string;
  id?: string;
  align?: "left" | "split";
  className?: string;
}

export function SectionIntro({
  title,
  lead,
  id,
  className = "",
}: SectionIntroProps) {
  return (
    <div className={`max-w-[58ch] space-y-4 ${className}`.trim()}>
      <Heading as="h2" variant="section" id={id}>
        {title}
      </Heading>
      {lead ? <p className="type-lead text-ink-secondary">{lead}</p> : null}
    </div>
  );
}
