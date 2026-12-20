const CAPABILITY_ITEMS = [
  "Brand Strategy",
  "Visual Identity",
  "Design Systems",
  "UI/UX Design",
  "Web Development",
  "Responsive Craft",
  "SEO Foundations",
  "Campaign Creative",
  "Social Content",
  "Video Direction",
  "Brand Guidelines",
  "Launch Support",
];

/**
 * Pure-CSS infinite marquee of Beyond One's verified capabilities.
 * Zero JavaScript, pauses on hover, respects prefers-reduced-motion.
 */
export function CapabilitiesMarqueeSection() {
  const loop = [...CAPABILITY_ITEMS, ...CAPABILITY_ITEMS];

  return (
    <section
      aria-label="Core capabilities"
      className="beyond-marquee overflow-hidden border-y border-border bg-surface py-5"
    >
      <div className="beyond-marquee-track items-center gap-8 md:gap-12">
        {loop.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            aria-hidden={idx >= CAPABILITY_ITEMS.length}
            className="inline-flex shrink-0 items-center gap-8 text-[0.9375rem] font-semibold tracking-[-0.01em] text-brand-deep md:gap-12"
          >
            <span>{item}</span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
          </span>
        ))}
      </div>
    </section>
  );
}
