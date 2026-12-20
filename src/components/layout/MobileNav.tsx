"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import type { NavItem } from "@/config/site";
import { Button } from "@/components/ui/Button";

interface MobileNavProps {
  items: NavItem[];
}

export function MobileNav({ items }: MobileNavProps) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const isOpen = openPath === pathname;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Tab") {
        const links = panelRef.current?.querySelectorAll("a");
        const last = links?.[links.length - 1];
        if (event.shiftKey && document.activeElement === triggerRef.current) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          triggerRef.current?.focus();
        }
      }
      if (event.key === "Escape") {
        setOpenPath(null);
        triggerRef.current?.focus();
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    // Focus first link inside mobile menu for keyboard accessibility
    const firstLink = panelRef.current?.querySelector<HTMLElement>("a");
    firstLink?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpenPath(isOpen ? null : pathname)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-border bg-canvas text-ink transition-colors hover:bg-surface"
      >
        {isOpen ? (
          <X aria-hidden="true" className="h-5 w-5" />
        ) : (
          <Menu aria-hidden="true" className="h-5 w-5" />
        )}
      </button>

      {isOpen ? (
        <div
          className="fixed inset-x-0 top-[68px] bottom-0 z-50 border-t border-border bg-canvas"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          id="mobile-navigation"
          ref={panelRef}
        >
          <nav className="flex h-full flex-col justify-between overflow-y-auto px-5 py-8">
            <ul className="flex flex-col divide-y divide-border">
              {items.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setOpenPath(null)}
                      className={`flex min-h-[52px] items-center justify-between py-3 text-[1.125rem] font-semibold transition-colors ${
                        isActive ? "text-brand" : "text-ink hover:text-brand"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-accent"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="pt-6">
              <Button
                href="/contact"
                className="w-full"
                onClick={() => setOpenPath(null)}
              >
                Start a project
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
