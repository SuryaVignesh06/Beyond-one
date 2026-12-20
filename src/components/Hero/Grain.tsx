/**
 * Zero-lag subtle inner vignette overlay.
 * Film grain is handled efficiently by GlimmerVale's pre-baked 128px tile
 * instead of a heavy full-screen live SVG feTurbulence filter.
 */
export function Grain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 56%, rgba(0, 10, 30, 0.34) 100%)",
        }}
      />
    </div>
  );
}
