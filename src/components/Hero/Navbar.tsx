"use client";

import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND } from "@/lib/brand";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="hero-nav-enter absolute inset-x-0 top-0 z-30 px-5 pt-6 md:px-[25px] md:pt-8">
      <nav
        aria-label="Primary"
        className="relative mx-auto flex max-w-[1440px] items-center justify-between"
      >
        {/* Left: Beyond One transparent logo */}
        <Link
          href="/"
          aria-label={`${BRAND.name} home`}
          className="inline-flex min-h-[44px] items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <Image
            src={BRAND.logoSrc}
            unoptimized
            alt={BRAND.name}
            width={BRAND.logoWidth}
            height={BRAND.logoHeight}
            priority
            className="studio-mark h-9 w-auto object-contain md:h-11"
          />
        </Link>

        {/* Center: glassmorphism pill nav */}
        <div
          className={`hidden items-center gap-6 rounded-full border border-white/20 px-7 md:flex lg:gap-8 ${
            scrolled
              ? "scale-[0.96] backdrop-blur-[24px]"
              : "scale-100 backdrop-blur-[18px]"
          } transition-all duration-300 ease-[var(--ease-studio)]`}
          style={{
            height: "52px",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%), rgba(255,255,255,0.08)",
            backdropFilter: scrolled
              ? "blur(24px) saturate(140%)"
              : "blur(18px) saturate(140%)",
            WebkitBackdropFilter: scrolled
              ? "blur(24px) saturate(140%)"
              : "blur(18px) saturate(140%)",
            boxShadow:
              "0 8px 32px rgba(0, 10, 40, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.25)",
          }}
        >
          {BRAND.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-[14px] font-medium text-white/90 transition-all duration-200 hover:bg-white/[0.12] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right: secondary text link + dark teal-slate CTA pill */}
        <div className="hidden items-center md:flex">
          <Link
            href={BRAND.secondaryAction.href}
            className="mr-5 rounded-sm text-[14px] font-medium text-white/95 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {BRAND.secondaryAction.label}
          </Link>

          <Link
            href={BRAND.cta.href}
            className="inline-flex h-[42px] items-center justify-center rounded-full border border-white/25 px-[22px] text-[14px] font-medium text-white backdrop-blur-[18px] transition-all duration-200 ease-[var(--ease-studio)] hover:-translate-y-px hover:border-white/40 hover:brightness-110 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.05) 100%), rgba(7, 81, 63, 0.34)",
              backdropFilter: "blur(18px) saturate(150%)",
              WebkitBackdropFilter: "blur(18px) saturate(150%)",
              boxShadow:
                "0 8px 28px rgba(0, 14, 38, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.32), inset 0 -1px 0 rgba(7, 81, 63, 0.22)",
            }}
          >
            {BRAND.cta.label}
          </Link>
        </div>

        {/* Mobile hamburger circle */}
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="hero-mobile-menu"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:hidden"
        >
          {menuOpen ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile full-width glass sheet */}
      {menuOpen ? (
        <div
          id="hero-mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="mt-4 rounded-3xl border border-white/20 p-5 text-white backdrop-blur-2xl md:hidden"
          style={{
            background: "rgba(3, 20, 51, 0.82)",
            boxShadow:
              "0 20px 50px rgba(0, 10, 40, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.18)",
          }}
        >
          <ul className="flex flex-col divide-y divide-white/10">
            {BRAND.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] items-center text-[16px] font-medium text-white/95 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={BRAND.secondaryAction.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] items-center text-[16px] font-medium text-white/95 transition-colors hover:text-white"
              >
                {BRAND.secondaryAction.label}
              </Link>
            </li>
          </ul>

          <div className="mt-4 pt-2">
            <Link
              href={BRAND.cta.href}
              onClick={() => setMenuOpen(false)}
              className="flex h-[44px] w-full items-center justify-center rounded-full bg-white text-[15px] font-medium text-[#0b0f14] transition-transform active:scale-[0.98]"
            >
              {BRAND.cta.label}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
