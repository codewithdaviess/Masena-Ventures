"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import DesktopNavbar from "./DesktopNavbar";
import { MobileNavbar } from "./MobileNavbar";
import { navigationItems } from "./navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const isExperienceDetail = /^\/experiences\/[^/]+$/.test(pathname);
  const showLightNavbar = isScrolled || isExperienceDetail;

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={`absolute left-0 top-0 z-100 w-full transition-all duration-300 ${
        showLightNavbar ? "fixed bg-background shadow-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-12">
        <Link href="/" aria-label="Masena Grand Ventures home" className="flex shrink-0 items-center">
          <Image
            src={
              showLightNavbar
                ? "/images/general/masena-grand-logo-02.png"
                : "/images/general/masena-grand-logo-04.png"
            }
            alt="Masena Grand Ventures"
            width={showLightNavbar ? 5001 : 6667}
            height={showLightNavbar ? 1667 : 3334}
            quality={70}
            sizes="(min-width: 1024px) 180px, (min-width: 640px) 130px, 160px"
            className="h-auto w-40 object-contain sm:w-32.5 lg:w-45"
          />
        </Link>

        <DesktopNavbar items={navigationItems} isScrolled={showLightNavbar} />
        <div className="md:hidden">
          <MobileNavbar items={navigationItems} isScrolled={showLightNavbar} />
        </div>
      </div>
    </header>
  );
}
