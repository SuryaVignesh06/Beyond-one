"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import type { NavItem } from "@/config/site";
import styles from "./Header.module.css";

export function MobileNav({
  items,
  currentHref,
}: {
  items: NavItem[];
  currentHref?: string;
}) {
  const panel = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const wide = matchMedia("(min-width: 768px)");
    const dialog = panel.current!;
    function dismiss() {
      dialog.close();
    }
    wide.addEventListener("change", dismiss);
    return () => wide.removeEventListener("change", dismiss);
  }, []);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => panel.current?.showModal()}
        aria-haspopup="dialog"
        aria-controls="mobile-navigation"
        aria-label="Open navigation menu"
        className="inline-flex h-11 w-11 items-center justify-center text-ink"
      >
        <Menu aria-hidden size={20} />
      </button>
      <dialog
        ref={panel}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={styles.mobile}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="px-5 pb-4 pt-3">
          <div className="flex items-center justify-between">
            <span className="studio-kicker">Menu</span>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => panel.current?.close()}
              className="grid size-11 place-items-center rounded-full bg-brand text-on-dark"
            >
              <X aria-hidden size={20} />
            </button>
          </div>
          <nav aria-label="Primary">
            <ul className="divide-y divide-control-border/30">
              {items.map(({ href, label }) => {
                const active = currentHref === href;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={
                        active
                          ? href.startsWith("/#")
                            ? "location"
                            : "page"
                          : undefined
                      }
                      onClick={() => panel.current?.close()}
                      className="flex min-h-14 items-center justify-between text-lg font-semibold hover:underline"
                    >
                      {label}
                      {active && (
                        <span
                          aria-hidden
                          className="size-2 rounded-full bg-accent"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </dialog>
    </div>
  );
}
