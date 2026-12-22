import type { ExperienceEntry } from "@/types/content";

export const EXPERIENCES: ExperienceEntry[] = [
  {
    slug: "card-studio",
    title: "Christmas Card Studio",
    summary: "Compose, preview, and download a printed-style seasonal card.",
    description:
      "Choose from three Northlight & Hearthlight stationery editions, write a personal note, and export a crisp 4:5 PNG keepsake directly from your browser.",
    href: "/experiences/card-studio",
    status: "available",
    actionLabel: "Open Card Studio",
    coordinates: "Station 01, Print Room",
  },
  {
    slug: "field-notes",
    title: "Winter Field Notes & Recipes",
    summary: "Midwinter history, folklore archives, and hearthside kitchen recipes.",
    description:
      "Explore documented midwinter origins alongside two seasonal kitchen staples prepared for quiet December nights.",
    href: "/history#winter-almanac",
    status: "available",
    actionLabel: "Read Field Notes",
    coordinates: "Station 02, Archive",
  },
  {
    slug: "snow-globe",
    title: "Observatory Snow Globe",
    summary: "Interactive glass snow globe stage with gentle shake physics.",
    description:
      "Craft an interactive winter snow globe with swirl physics, saved local presets, and 1:1 PNG keepsake export.",
    href: "/experiences/snow-globe",
    status: "available",
    actionLabel: "Open Snow Globe Studio",
    coordinates: "Station 03, Observatory",
  },
  {
    slug: "tree-studio",
    title: "Timber Tree Studio",
    summary: "Tactile ornament placement on a layered winter pine.",
    description:
      "Scheduled for Phase 7 of the Winter Atlas roadmap with tap-to-place controls and local draft saving.",
    href: "/experiences#upcoming",
    status: "planned",
    actionLabel: "Planned, Phase 7",
    coordinates: "Station 04, Pine Ridge",
  },
];
