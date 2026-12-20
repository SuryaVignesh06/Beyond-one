"use client";

import Image from "@/components/ui/SiteImage";
import { BRAND } from "@/lib/brand";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavItem } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MobileNav } from "@/components/layout/MobileNav";

interface HeaderProps {
  siteName: string;
  navItems: NavItem[];
}

export function Header({ siteName, navItems }: HeaderProps) {
  const pathname = usePathname();
  const links =
    pathname === "/"
      ? [...navItems, ...BRAND.nav.filter((item) => item.href.startsWith("/#"))]
      : navItems;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-canvas transition-colors duration-[180ms] ease-[var(--ease-studio)] ${
        scrolled
          ? "border-b border-border shadow-subtle"
          : "border-b border-transparent"
      }`}
    >
      <Container size="wide">
        <div className="flex h-[68px] items-center justify-between gap-4 md:h-[76px]">
          <Link
            href="/"
            aria-label={`${siteName} home`}
            className="inline-flex min-h-[44px] items-center rounded-control"
          >
            <Image
              src={BRAND.logoSrc}
              width={BRAND.logoWidth}
              height={BRAND.logoHeight}
              sizes="(max-width: 767px) 96px, 112px"
              alt={siteName}
              className="h-auto w-24 md:w-28"
            />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 md:flex lg:gap-8"
          >
            <ul className="flex items-center gap-5 lg:gap-7">
              {links.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`inline-flex min-h-[44px] items-center text-[0.9375rem] font-medium leading-[1.25] transition-colors duration-[180ms] ease-[var(--ease-studio)] ${
                        isActive
                          ? "text-brand font-semibold"
                          : "text-ink-secondary hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Button href="/contact" size="sm">
              Start a project
            </Button>
          </nav>

          <MobileNav items={links} />
        </div>
      </Container>
    </header>
  );
}

