export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroupItem {
  id: string;
  label: string;
  items: NavLinkItem[];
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

export const KEEPSAKE_LINKS: NavLinkItem[] = [
  { label: "Wish List", href: "/wish-list" },
  { label: "Good Deeds", href: "/good-deeds" },
  { label: "Letters to Santa", href: "/letters" },
  { label: "Track Santa", href: "/track-santa" },
  { label: "Card Studio", href: "/experiences/card-studio" },
  { label: "About", href: "/about" },
];

/** Grouped desktop & mobile navigation surfacing every Wonderland and footer destination without overflow. */
export const NAV_GROUPS: NavGroupItem[] = [
  {
    id: "explore",
    label: "Explore",
    items: [
      {
        label: "Santa's Village",
        href: "/village",
        description: "Interactive 7-landmark map & present hunt",
      },
      {
        label: "History",
        href: "/history",
        description: "Christmas timeline & Santa's evolution",
      },
      {
        label: "World",
        href: "/around-the-world",
        description: "Global traditions & hearth recipes",
      },
      {
        label: "All Experiences",
        href: "/experiences",
        description: "Directory of every open station",
      },
    ],
  },
  {
    id: "create",
    label: "Create",
    items: [
      {
        label: "Create Studio",
        href: "/create",
        description: "Snow globes, hearth & shared wall",
      },
      {
        label: "Card Studio",
        href: "/experiences/card-studio",
        description: "Design & download 4:5 holiday cards",
      },
      {
        label: "Snow Globe Studio",
        href: "/experiences/snow-globe",
        description: "Build & save custom glass globes",
      },
      {
        label: "Letters to Santa",
        href: "/letters",
        description: "Private wax-seal stationery composer",
      },
    ],
  },
  {
    id: "my-christmas",
    label: "My Christmas",
    items: [
      {
        label: "Journey",
        href: "/journey",
        description: "XP, Elf Rank, badges & backup",
      },
      {
        label: "Wish List",
        href: "/wish-list",
        description: "Searchable device-local gift list",
      },
      {
        label: "Good Deeds",
        href: "/good-deeds",
        description: "Personal kindness log & milestones",
      },
      {
        label: "About",
        href: "/about",
        description: "How Winter Wonder protects privacy",
      },
    ],
  },
];
