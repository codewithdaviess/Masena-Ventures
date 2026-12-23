"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { NavigationItem } from "./navigation";

type MobileNavbarProps = {
  isScrolled: boolean;
  items: NavigationItem[];
};

export function MobileNavbar({ isScrolled, items }: MobileNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = (restoreFocus = false) => {
    setIsOpen(false);
    if (restoreFocus) {
      menuButtonRef.current?.focus();
    }
  };

  useEffect(() => {
    document.body.classList.toggle("mobile-menu-open", isOpen);
    document.documentElement.classList.toggle("mobile-menu-open", isOpen);

    return () => {
      document.body.classList.remove("mobile-menu-open");
      document.documentElement.classList.remove("mobile-menu-open");
    };
  }, [isOpen]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu(true);
      }
    };

    const closeOnDesktop = () => {
      if (window.innerWidth >= 768) {
        closeMenu();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, []);

  return (
    <>
      <button
        ref={menuButtonRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-controls={menuId}
        aria-expanded={isOpen}
        className={`relative z-10001 flex size-11 shrink-0 touch-manipulation select-none items-center justify-center ${
          isOpen || isScrolled ? "text-foreground" : "text-white"
        }`}
        style={{ WebkitTapHighlightColor: "transparent" }}
      >
        <span className="relative flex h-5 w-6 items-center justify-center">
          <span className={`absolute block h-px w-6 bg-current transition-transform duration-300 ${isOpen ? "rotate-45" : "-translate-y-2"}`} />
          <span className={`absolute block h-px w-6 bg-current transition-opacity duration-200 ${isOpen ? "opacity-0" : "opacity-100"}`} />
          <span className={`absolute block h-px w-6 bg-current transition-transform duration-300 ${isOpen ? "-rotate-45" : "translate-y-2"}`} />
        </span>
      </button>

      <div
        id={menuId}
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed inset-x-0 top-0 z-10000 h-dvh w-full bg-background transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "pointer-events-auto translate-y-0" : "pointer-events-none -translate-y-full"
        }`}
      >
        <nav aria-label="Mobile navigation" className="h-full overflow-y-auto overscroll-contain px-6 pb-8 pt-24">
          <ul className="flex min-h-[calc(100%-72px)] flex-col">
            {items.map((item) => (
              <li key={item.href} className="border-b border-border">
                <Link
                  href={item.href}
                  onClick={() => closeMenu()}
                  className="block py-5 text-sm font-medium tracking-[0.12em] text-foreground transition-colors active:text-brand-blue"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-auto pt-6">
              <Link
                href="/contact"
                onClick={() => closeMenu()}
                className="flex min-h-12 items-center justify-center bg-brand-blue px-5 py-3 text-sm font-medium tracking-[0.14em] text-white active:bg-brand-blue/80"
              >
                Enquire
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
