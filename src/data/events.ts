import type { SeasonalEvent } from "@/types/content";

export const SEASONAL_EVENTS: SeasonalEvent[] = [
  {
    id: "tree-lighting-2026",
    title: "Evergreen Ridge Lantern Lighting",
    description:
      "Opening lantern vigil marking the start of the Winter Wonder 2026 atlas season.",
    startsAt: "2026-12-15T18:00:00Z",
    dateLabel: "December 15, 2026",
    timeLabel: "18:00",
    timezoneLabel: "Local Observatory Time",
    location: "Central Atlas Clearing (In-Site Story)",
    kind: "site-story",
  },
  {
    id: "carols-candlelight-2026",
    title: "Solstice Carols by Candlelight",
    description:
      "An evening pause for acoustic winter arrangements and hearthside reading before the longest night.",
    startsAt: "2026-12-20T19:30:00Z",
    dateLabel: "December 20, 2026",
    timeLabel: "19:30",
    timezoneLabel: "Local Observatory Time",
    location: "The Great Timber Hall (In-Site Story)",
    kind: "site-story",
  },
  {
    id: "christmas-eve-watch-2026",
    title: "Northern Star Watch & Sleigh Dispatch",
    description:
      "Final midnight watch leading into Christmas Day 2026 across local timezones.",
    startsAt: "2026-12-24T23:00:00Z",
    dateLabel: "December 24, 2026",
    timeLabel: "23:00",
    timezoneLabel: "Your Local Timezone",
    location: "North Pole Waypoint (Fictional Dispatch)",
    kind: "seasonal-milestone",
  },
];
