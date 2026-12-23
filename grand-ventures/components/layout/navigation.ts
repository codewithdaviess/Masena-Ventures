export type NavigationItem = {
  href: string;
  label: string;
};

export const navigationItems: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Experiences", href: "/experiences" },
  { label: "Transfers", href: "/transfers" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];
