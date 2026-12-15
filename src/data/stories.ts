import type { FieldStory } from "@/types/content";

export const FIELD_STORIES: FieldStory[] = [
  {
    id: "ancient-midwinter",
    category: "Historical Note",
    title: "The Ancient Midwinter Origins",
    excerpt:
      "Long before December 25 became a formal holiday, winter solstice festivals across Europe and Rome celebrated returning light.",
    body: [
      "Across early European communities, midwinter marked a quiet turning point when the shortest days gave way to the promise of returning sunlight. Evergreen boughs were brought indoors as a living reminder that winter would pass.",
      "In ancient Rome, Saturnalia honored Saturn in mid-December with shared feasts, candle lighting, and role reversals. By the fourth century, church leaders in Rome established December 25 as the Feast of the Nativity, weaving Christian observance into the familiar cadence of midwinter gatherings.",
    ],
    sourceNote:
      "Historical summary: Roman calendar records (Chronography of 354 AD) and European midwinter folklore archives.",
  },
  {
    id: "legend-of-st-nick",
    category: "Folklore Archive",
    title: "From Myra to Sinterklaas",
    excerpt:
      "How a fourth-century bishop in coastal Anatolia inspired centuries of winter generosity and modern Santa lore.",
    body: [
      "The historical figure behind Santa Claus is Saint Nicholas, a fourth-century Greek Christian bishop of Myra in modern-day Turkey, remembered in early hagiographies for quiet generosity toward families and sailors in distress.",
      "Through centuries of Dutch winter tradition, his name evolved into Sinterklaas (a shortened form of Sint Nikolaas), carried across the Atlantic and reimagined in nineteenth-century verse and illustration into the gift-bearer of the North Pole.",
    ],
    sourceNote:
      "Folklore summary: Early Patristic accounts of Nicholas of Myra and 19th-century Dutch-American winter traditions.",
    image: "/images/characters/santa.webp",
    imageAlt:
      "Illustrated portrait of Santa Claus beside a wooden sleigh and reindeer against snow-dusted pine trees at winter dawn",
  },
];
