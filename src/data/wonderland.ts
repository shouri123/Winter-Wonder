export interface VillageLocation {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  activity: string;
  image: string;
  alt: string;
  actionLabel: string;
  actionHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  mapX: number;
  mapY: number;
  status: "open" | "seasonal";
}

export interface VillageChallengePresent {
  id: string;
  label: string;
  hint: string;
  mapX: number;
  mapY: number;
}

export type WishCategory = "toys" | "books" | "clothes" | "electronics" | "other";

export interface WishItem {
  id: string;
  title: string;
  note?: string;
  category: WishCategory;
  createdAt: string;
}

export type KindnessCategoryId =
  | "help-others"
  | "share-happiness"
  | "care-for-nature"
  | "be-thankful";

export interface GoodDeedEntry {
  id: string;
  category: KindnessCategoryId;
  title: string;
  note?: string;
  completedAt: string;
}

export interface SantaLetterEntry {
  id: string;
  displayName: string;
  age?: string;
  subject: string;
  message: string;
  attachedWishCount: number;
  createdAt: string;
  status: "saved-locally";
}

export interface SantaRouteStop {
  id: string;
  city: string;
  country: string;
  region: string;
  sampleTime: string;
  fact: string;
  globeX: number;
  globeY: number;
}

export const VILLAGE_LOCATIONS: VillageLocation[] = [
  {
    id: "elf-quarters",
    slug: "elf-quarters",
    title: "Elf Quarters",
    subtitle: "Kindness Ledger & Cocoa Kitchen",
    description:
      "Rows of timber cottages with warm amber shutters where toymakers log seasonal kindness deeds and rest over ginger cocoa.",
    activity: "Log a kind act in the Good Deeds Tracker or browse Hearth Recipes",
    image: "/images/pillars/cottage.webp",
    alt: "Snow-covered timber cottage glowing softly among pine trees",
    actionLabel: "Open Good Deeds",
    actionHref: "/good-deeds",
    secondaryLabel: "Browse Hearth Recipes",
    secondaryHref: "/around-the-world#hearth-kitchen",
    mapX: 16,
    mapY: 58,
    status: "open",
  },
  {
    id: "santa-workshop",
    slug: "santa-workshop",
    title: "Santa's Workshop",
    subtitle: "Toy Factory & Wrapping Bench",
    description:
      "The main timber hall where wooden trains, puzzle boxes, and ribboned parcels are crafted and checked twice before sleigh dispatch.",
    activity: "Play Santa's Delivery Mission or Starlight Gift Catcher",
    image: "/images/gallery/hearth-study.webp",
    alt: "Warm indoor craft table with beeswax candle and journal overlooking snow",
    actionLabel: "Play Delivery Mission",
    actionHref: "/arcade?game=delivery",
    secondaryLabel: "Play Gift Catcher",
    secondaryHref: "/arcade?game=catcher",
    mapX: 48,
    mapY: 44,
    status: "open",
  },
  {
    id: "reindeer-barn",
    slug: "reindeer-barn",
    title: "Reindeer Barn",
    subtitle: "Winter Atlas & December Dispatch",
    description:
      "A red timber barn beside snow-draped fences where Dasher, Dancer, Prancer, and Rudolph chart global holiday traditions.",
    activity: "Stamp your passport Around the World or preview the demo route",
    image: "/images/characters/rudolph.webp",
    alt: "Lead reindeer ready in snowy winter harness",
    actionLabel: "Around the World",
    actionHref: "/around-the-world",
    secondaryLabel: "Follow Demo Route",
    secondaryHref: "/track-santa",
    mapX: 82,
    mapY: 64,
    status: "open",
  },
  {
    id: "gift-factory",
    slug: "gift-factory",
    title: "Christmas Gift Factory",
    subtitle: "Wish Sorting & Ribbon Room",
    description:
      "Shelves stacked neatly by toys, books, clothes, and handmade keepsakes paired cleanly with your personal Wish List.",
    activity: "Organise your personal Christmas Wish List",
    image: "/images/pillars/gifts.webp",
    alt: "Wrapped red velvet Christmas parcel tied with gold satin ribbon",
    actionLabel: "Open Wish List",
    actionHref: "/wish-list",
    mapX: 74,
    mapY: 33,
    status: "open",
  },
  {
    id: "santa-house",
    slug: "santa-house",
    title: "Santa's House & Office",
    subtitle: "Mystery Study & Postbox Desk",
    description:
      "Santa's quiet study desk overlooking pine ridges, filled with wax-sealed letters, brass stamps, and the Golden Key mystery clues.",
    activity: "Solve Santa's Mystery chapters or write a keepsake letter",
    image: "/images/wonderland/letters-stationery.webp",
    alt: "Red North Pole cast-iron postbox with cream parchment letters",
    actionLabel: "Solve Santa's Mystery",
    actionHref: "/arcade?game=mystery",
    secondaryLabel: "Write to Santa",
    secondaryHref: "/letters",
    mapX: 25,
    mapY: 28,
    status: "open",
  },
  {
    id: "christmas-museum",
    slug: "christmas-museum",
    title: "Christmas Museum",
    subtitle: "North Pole Archives & Heritage",
    description:
      "Lantern-lit timber galleries tracing winter traditions across centuries, from evergreen boughs to the five-stage Evolution of Santa Claus.",
    activity: "Tour 5 Christmas History eras and pass History Trivia",
    image: "/images/gallery/winter-outpost.webp",
    alt: "Snowy timber outpost illuminated by warm lantern light in winter",
    actionLabel: "Explore Christmas History",
    actionHref: "/history",
    mapX: 42,
    mapY: 74,
    status: "open",
  },
  {
    id: "elf-academy",
    slug: "elf-academy",
    title: "Elf Academy",
    subtitle: "Snow Globe & Card Craft Studio",
    description:
      "Upper-ridge studio benches where apprentice elves hand-paint glass snow globes, fold stationery, and test festive card designs.",
    activity: "Craft a custom Snow Globe or printable holiday card",
    image: "/images/pillars/snowglobe.webp",
    alt: "Handcrafted glass snow globe resting on a snowy pine bench",
    actionLabel: "Open Create Studio",
    actionHref: "/create",
    mapX: 60,
    mapY: 22,
    status: "open",
  },
];

export const VILLAGE_CHALLENGE_PRESENTS: VillageChallengePresent[] = [
  {
    id: "present-1",
    label: "Pinecone Ribbon Parcel",
    hint: "Tucked beneath the frosted pines near Elf Quarters.",
    mapX: 11,
    mapY: 80,
  },
  {
    id: "present-2",
    label: "Brass Bell Box",
    hint: "Resting beside the lantern footbridge along the central path.",
    mapX: 33,
    mapY: 51,
  },
  {
    id: "present-3",
    label: "Peppermint Keepsake",
    hint: "Half-hidden in fresh snow between the workshop and museum.",
    mapX: 59,
    mapY: 62,
  },
  {
    id: "present-4",
    label: "Starlight Wrapping Tin",
    hint: "Stacked beside the Gift Factory ribbon steps.",
    mapX: 88,
    mapY: 46,
  },
  {
    id: "present-5",
    label: "Golden Cedar Gift",
    hint: "Glowing softly beside the southern paddock fence.",
    mapX: 70,
    mapY: 82,
  },
];

export const WISH_CATEGORIES: Array<{ id: WishCategory | "all"; label: string }> = [
  { id: "all", label: "All Wishes" },
  { id: "toys", label: "Toys" },
  { id: "books", label: "Books" },
  { id: "clothes", label: "Clothes" },
  { id: "electronics", label: "Electronics" },
  { id: "other", label: "Other" },
];

export const SAMPLE_INITIAL_WISHES: WishItem[] = [
  {
    id: "wish-train",
    title: "Wooden Express Train Set",
    note: "Classic painted beechwood cars for around the tree",
    category: "toys",
    createdAt: "2026-12-10",
  },
  {
    id: "wish-book",
    title: "Illustrated Nordic Winter Tales",
    note: "For Christmas Eve reading by the fire",
    category: "books",
    createdAt: "2026-12-12",
  },
  {
    id: "wish-sweater",
    title: "Evergreen Knitted Wool Sweater",
    note: "Warm heavy knit for snowy mornings",
    category: "clothes",
    createdAt: "2026-12-14",
  },
];

export const KINDNESS_CATEGORIES: Array<{
  id: KindnessCategoryId;
  title: string;
  description: string;
  suggestions: string[];
}> = [
  {
    id: "help-others",
    title: "Help Others",
    description: "Lend a steady hand at home, school, or in your neighborhood.",
    suggestions: [
      "Clear snow or sweep the front steps for a neighbor",
      "Help cook dinner or wash dishes without being asked",
      "Read a story aloud to a younger sibling or family member",
    ],
  },
  {
    id: "share-happiness",
    title: "Share Happiness",
    description: "Send encouragement, bake extra treats, or donate warm coats.",
    suggestions: [
      "Bake gingerbread or cookies to share with a friend",
      "Donate gently worn gloves or books to a community box",
      "Call a grandparent or distant relative just to catch up",
    ],
  },
  {
    id: "care-for-nature",
    title: "Care for Nature",
    description: "Look after winter birds, indoor plants, and shared trails.",
    suggestions: [
      "Refill a backyard bird feeder during frosty weather",
      "Pick up litter along your local park path",
      "Reuse gift wrapping ribbon and kraft paper bags",
    ],
  },
  {
    id: "be-thankful",
    title: "Be Thankful",
    description: "Notice quiet helpers and say thank you in a lasting way.",
    suggestions: [
      "Leave a thank-you note for your postal carrier or driver",
      "Write a genuine appreciation card for a teacher or mentor",
      "List three small moments you felt grateful for today",
    ],
  },
];

export const DEED_MILESTONE_BADGES = [
  { count: 1, title: "First Candle Lit", note: "Started your kindness ledger" },
  { count: 5, title: "Warm Lantern", note: "5 acts logged on your device" },
  { count: 10, title: "Evergreen Friend", note: "10 thoughtful deeds shared" },
  { count: 18, title: "Workshop Helper", note: "18 acts bright enough for midnight" },
  { count: 25, title: "North Pole Star", note: "Full 25-deed winter milestone" },
] as const;

export const DEMO_SANTA_ROUTE: SantaRouteStop[] = [
  {
    id: "north-pole",
    city: "North Pole Workshop",
    country: "Arctic Circle",
    region: "Launch Pad (Demo Stop 1)",
    sampleTime: "Dec 24, 18:00 UTC (Sample)",
    fact: "Sample dispatch departure coordinates at 66°33'N where parcels are loaded.",
    globeX: 52,
    globeY: 16,
  },
  {
    id: "tokyo",
    city: "Tokyo & Kyoto",
    country: "Japan",
    region: "East Asia (Demo Stop 2)",
    sampleTime: "Dec 24, 21:00 JST (Sample)",
    fact: "Winter illuminations glow along riverfronts and families share strawberry shortcake.",
    globeX: 80,
    globeY: 48,
  },
  {
    id: "oslo",
    city: "Oslo & Bergen",
    country: "Norway",
    region: "Nordic Fjords (Demo Stop 3)",
    sampleTime: "Dec 24, 23:15 CET (Sample)",
    fact: "Paper lanterns and spiced pepparkakor illuminate quiet snow-covered fjords.",
    globeX: 64,
    globeY: 30,
  },
  {
    id: "london",
    city: "London",
    country: "United Kingdom",
    region: "Atlantic Crossing (Demo Stop 4)",
    sampleTime: "Dec 25, 00:30 GMT (Sample)",
    fact: "Trafalgar Square's tall Norwegian spruce stands bright beside Georgian brickwork.",
    globeX: 46,
    globeY: 36,
  },
  {
    id: "montreal",
    city: "Montreal & Quebec",
    country: "Canada",
    region: "St. Lawrence Valley (Demo Stop 5)",
    sampleTime: "Dec 25, 01:45 EST (Sample)",
    fact: "Cobblestone streets and neighborhood skating rinks glisten beneath crisp snow.",
    globeX: 30,
    globeY: 42,
  },
  {
    id: "chicago",
    city: "Chicago",
    country: "United States",
    region: "Great Lakes (Demo Stop 6)",
    sampleTime: "Dec 25, 02:30 CST (Sample)",
    fact: "Windows glow along the lakefront while stockings hang above cedar mantels.",
    globeX: 19,
    globeY: 56,
  },
];
