import { HeroScene } from "@/components/Hero/HeroScene";
import { Navbar } from "@/components/Hero/Navbar";
import { HeroContent } from "@/components/Hero/HeroContent";
import { Grain } from "@/components/Hero/Grain";

export function Hero() {
  return (
    <section
      aria-label="Beyond One introduction"
      className="relative h-screen min-h-[640px] w-full overflow-hidden bg-[#04295e]"
    >
      {/* Viewport-aware WebGL stage (frees GPU memory when scrolled past or tab hidden) */}
      <HeroScene />

      {/* Soft radial readability wash so white headline stays crisp over drifting clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[15]"
        style={{
          background:
            "radial-gradient(56% 36% at 50% 34%, rgba(3, 24, 62, 0.34) 0%, rgba(3, 24, 62, 0.14) 55%, transparent 100%)",
        }}
      />

      {/* Glassmorphism pill navigation */}
      <Navbar />

      {/* Centered script headline, subtext, and magnetic pill CTA */}
      <HeroContent />

      {/* Quiet scroll cue */}
      <a
        href="#studio-intro"
        aria-label="Scroll to studio introduction"
        className="hero-cta-enter absolute bottom-5 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-2 text-[12px] font-medium tracking-[0.14em] text-white/85 uppercase transition-opacity hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:flex"
      >
        <span>Scroll</span>
        <span aria-hidden="true" className="h-6 w-px bg-white/65" />
      </a>

      {/* Subtle cinematic inner vignette */}
      <Grain />
    </section>
  );
}
