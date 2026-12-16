export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Santa's Village", href: "/village" },
  { label: "Arcade", href: "/arcade" },
  { label: "History", href: "/history" },
  { label: "World", href: "/around-the-world" },
  { label: "Create", href: "/create" },
  { label: "Journey", href: "/journey" },
];
