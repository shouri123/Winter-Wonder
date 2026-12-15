export interface SeasonalEvent {
  id: string;
  title: string;
  description: string;
  startsAt: string;
  dateLabel: string;
  timeLabel: string;
  timezoneLabel: string;
  location: string;
  kind: "site-story" | "seasonal-milestone";
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  caption: string;
  coordinates: string;
  credit: string;
}

export interface FieldStory {
  id: string;
  category: "Historical Note" | "Folklore Archive";
  title: string;
  excerpt: string;
  body: string[];
  sourceNote: string;
  image?: string;
  imageAlt?: string;
}

export interface ReindeerProfile {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  alt: string;
}

export interface RecipeItem {
  id: string;
  title: string;
  note: string;
  summary: string;
  image: string;
  alt: string;
  prepTime: string;
  ingredients: string[];
  instructions: string[];
}

export interface ExperienceEntry {
  slug: string;
  title: string;
  summary: string;
  description: string;
  href: string;
  status: "available" | "planned";
  actionLabel: string;
  coordinates: string;
}

export interface HolidayPick {
  id: string;
  title: string;
  category: string;
  description: string;
  note: string;
  iconName: "coffee" | "headphones" | "gift";
}

export interface GlobalTradition {
  id: string;
  regionLabel: string;
  title: string;
  body: string;
  fact: string;
  origin: string;
}

export interface MemoryPostcard {
  id: string;
  name: string;
  city: string;
  story: string;
  kind: "memory" | "letter" | "tradition";
  timestampLabel: string;
  isLocalUserPost?: boolean;
}
