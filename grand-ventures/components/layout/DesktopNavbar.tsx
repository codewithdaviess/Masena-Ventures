import Link from "next/link";
import type { NavigationItem } from "./navigation";

type DesktopNavbarProps = {
  isScrolled: boolean;
  items: NavigationItem[];
};

export default function DesktopNavbar({
  isScrolled,
  items,
}: DesktopNavbarProps) {
  const linkColor = isScrolled
    ? "text-foreground"
    : "text-white hover:text-white/80";
  const underlineColor = isScrolled ? "bg-black" : "bg-white";

  return (
    <div className="hidden items-center gap-8 md:flex lg:gap-10">
      <nav aria-label="Main navigation" className="flex items-center gap-7 lg:gap-9">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`group relative flex items-center py-2 text-xs font-medium tracking-[0.12em] transition-colors duration-200 ${linkColor}`}
          >
            {item.label}
            <span className={`absolute bottom-1 left-0 h-px w-0 transition-all duration-300 group-hover:w-full ${underlineColor}`} />
          </Link>
        ))}
      </nav>

      <Link
        href="/contact"
        className={`enquire-button ${
          isScrolled
            ? "bg-brand-blue text-white hover:bg-brand-blue/80"
            : "bg-white text-foreground hover:bg-brand-blue hover:text-white"
        }`}
      >
        Enquire
      </Link>
    </div>
  );
}
