export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Santa's Village", href: "/village" },
  { label: "Wish List", href: "/wish-list" },
  { label: "Good Deeds", href: "/good-deeds" },
  { label: "Letters", href: "/letters" },
  { label: "About", href: "/about" },
];
