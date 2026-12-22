"use client";

import { useEffect, useState } from "react";
import Image from "@/components/ui/SiteImage";
import { BRAND } from "@/lib/brand";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import type { NavItem } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MobileNav } from "@/components/layout/MobileNav";
import styles from "./Header.module.css";

interface HeaderProps {
  siteName: string;
  navItems: NavItem[];
}

export function Header({ siteName, navItems }: HeaderProps) {
  const pathname = usePathname();
  const [section, setSection] = useState("");
  useEffect(() => {
    if (pathname !== "/") return;
    const targets = ["services", "process", "faq"].map((id) =>
      document.getElementById(id),
    );
    let frame = 0;
    function update() {
      frame = 0;
      const line = Math.min(innerHeight * 0.35, 280);
      const current = targets.find((target) => {
        if (!target) return false;
        const { top, bottom } = target.getBoundingClientRect();
        return top <= line && bottom > line;
      });
      setSection(current?.id ?? "");
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  const currentHref =
    pathname === "/"
      ? section === "services"
        ? "/services"
        : section
          ? "/#" + section
          : undefined
      : navItems.find(
          ({ href }) => pathname === href || pathname.startsWith(href + "/"),
        )?.href;
  return (
    <header className={styles.header}>
      <Container size="wide" className={styles.bar}>
        <Link href="/" aria-label={`${siteName} home`} className={styles.home}>
          <Image
            src={BRAND.logoSrc}
            unoptimized
            className="studio-mark"
            width={BRAND.logoWidth}
            height={BRAND.logoHeight}
            sizes="(max-width: 767px) 64px, 88px"
            alt={siteName}
          />
        </Link>
        <nav aria-label="Primary" className={styles.navigation}>
          <ul className={styles.glass}>
            {navItems.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={
                    currentHref === href
                      ? pathname === "/"
                        ? "location"
                        : "page"
                      : undefined
                  }
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Button href={BRAND.cta.href} className={styles.cta}>
          {BRAND.cta.label}
          <span>
            <ArrowUpRight aria-hidden size={18} />
          </span>
        </Button>
        <MobileNav items={navItems} currentHref={currentHref} />
      </Container>
    </header>
  );
}
