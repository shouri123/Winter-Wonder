export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/#home" },
  { label: "Traditions", href: "/#almanac" },
  { label: "Mini-Games", href: "/#arcade" },
  { label: "Share & Map", href: "/#memories" },
  { label: "Card Studio", href: "/experiences/card-studio" },
];
