export type HistoryEraId = "4th-century" | "1823" | "1843" | "1840s" | "1930s";

export interface HistoryEra {
  id: HistoryEraId;
  year: string;
  shortLabel: string;
  title: string;
  location: string;
  summary: string;
  culturalShift: string;
  timeMachineAtmosphere: string;
  didYouKnow: string;
  image: string;
  imageAlt: string;
}

export type SantaEvolutionId =
  | "saint-nicholas"
  | "sinterklaas"
  | "father-christmas"
  | "victorian-santa"
  | "modern-santa";

export interface SantaEvolutionStage {
  id: SantaEvolutionId;
  stepNumber: number;
  name: string;
  era: string;
  origin: string;
  attire: string;
  role: string;
  story: string;
  signatureDetail: string;
  image: string;
  imageAlt: string;
}

export const HISTORY_ERAS: readonly HistoryEra[] = [
  {
    id: "4th-century",
    year: "4th Century",
    shortLabel: "336 AD · Origins",
    title: "Midwinter Light & Nicholas of Myra",
    location: "Rome & Myra, Anatolia",
    summary:
      "Roman records in the Chronography of 354 AD mark December 25 as the Feast of the Nativity, while accounts of Bishop Nicholas of Myra inspire an enduring custom of quiet, anonymous gift-giving.",
    culturalShift:
      "Midwinter gatherings wove evergreen boughs, candlelight, and charitable generosity into a calendar milestone centered on light returning after the winter solstice.",
    timeMachineAtmosphere:
      "Beeswax lamps flicker against stone arches while winter laurel hangs beside parchment calendars marked for late December.",
    didYouKnow:
      "Early accounts of Saint Nicholas of Myra describe him secretly tossing pouches of gold through a family's window at night—inspiring stockings and gifts arriving unseen.",
    image: "/images/gallery/hearth-study.webp",
    imageAlt:
      "Warm lantern-lit archival study desk with notebook and beeswax candle beside a snowy pine window",
  },
  {
    id: "1823",
    year: "1823",
    shortLabel: "1823 · Verse",
    title: "A Visit from St. Nicholas",
    location: "Troy & New York, United States",
    summary:
      "Published anonymously in the Troy Sentinel on December 23, 1823, and later attributed to Clement Clarke Moore, 'Twas the Night Before Christmas introduced the rooftop sleigh and eight named reindeer.",
    culturalShift:
      "Christmas Eve transformed from loud public street revelry into an intimate, family-centered night of quiet anticipation beside hung stockings.",
    timeMachineAtmosphere:
      "Fresh ink dries on broadsheet newsprint as frost crystals lace parlor windowpanes on December 24.",
    didYouKnow:
      "The original 1823 newspaper printing named the final two reindeer 'Dunder and Blixem'—Dutch for thunder and lightning—before later editions popularized Donner and Blitzen.",
    image: "/images/wonderland/letters-stationery.webp",
    imageAlt:
      "Red cast-iron postbox and cream parchment winter stationery tied for holiday dispatch",
  },
  {
    id: "1843",
    year: "1843",
    shortLabel: "1843 · Carol",
    title: "A Christmas Carol & First Holiday Cards",
    location: "London, England",
    summary:
      "In December 1843, Charles Dickens published A Christmas Carol while Sir Henry Cole and illustrator John Callcott Horsley released the first commercially printed Christmas cards in London.",
    culturalShift:
      "Hospitality toward neighbors, shared family dinners, and mailed seasonal greetings became defining pillars of the Victorian winter season.",
    timeMachineAtmosphere:
      "Gas lamps glow through crisp London mist over cobblestone bookshops stacked with crimson-bound novellas and hand-tinted cards.",
    didYouKnow:
      "All 6,000 copies of A Christmas Carol's first print run sold out between December 19 and Christmas Eve 1843, the same week Henry Cole sold roughly 1,000 holiday cards.",
    image: "/images/pillars/cottage.webp",
    imageAlt:
      "Snow-dusted timber cottage glowing warmly beneath evergreen pines",
  },
  {
    id: "1840s",
    year: "1840s",
    shortLabel: "1840s · Tree",
    title: "The Illustrated Christmas Tree",
    location: "Windsor & London, England",
    summary:
      "Rooted in sixteenth-century German Tannenbaum customs, indoor evergreen trees surged across Britain and North America after an 1848 Illustrated London News engraving showed Queen Victoria and Prince Albert beside a decorated tree.",
    culturalShift:
      "Handcrafted paper chains, gilded nuts, glass baubles, and candlelit fir boughs moved from regional European customs into parlors around the world.",
    timeMachineAtmosphere:
      "Fresh pine needles scent a quiet parlor while tin-clip candles and spun-glass ornaments catch the evening light.",
    didYouKnow:
      "When American magazines reprinted the 1848 Windsor Castle engraving in 1850, editors airbrushed out Victoria's royal crown so everyday readers could picture the tree in their own homes.",
    image: "/images/wonderland/good-deeds-tree.webp",
    imageAlt:
      "Evergreen Christmas tree dressed with warm golden lights and ribboned ornaments",
  },
  {
    id: "1930s",
    year: "1930s",
    shortLabel: "1930s · Icon",
    title: "Modern Crimson & Fur Iconography",
    location: "North America & Global Print",
    summary:
      "Starting in 1931, illustrator Haddon Sundblom painted a warm, grandfatherly Santa Claus in bright crimson and white fur trim for national winter campaigns, unifying Santa's modern visual identity.",
    culturalShift:
      "Magazine illustration, radio storytelling, and seasonal picture books standardized North Pole workshop lore across continents.",
    timeMachineAtmosphere:
      "Studio lamps illuminate oil palettes of deep crimson and snow white beside humming winter printing presses.",
    didYouKnow:
      "Sundblom first modeled Santa's cheerful expression on his retired salesman friend Lou Prentiss—and after Prentiss passed away, Sundblom painted from his own reflection in a mirror.",
    image: "/images/characters/santa.webp",
    imageAlt:
      "Illustrated portrait of Santa Claus in crimson fur-trimmed coat beside a sleigh and reindeer",
  },
];

export const SANTA_EVOLUTION_STAGES: readonly SantaEvolutionStage[] = [
  {
    id: "saint-nicholas",
    stepNumber: 1,
    name: "Historical Saint Nicholas",
    era: "4th Century AD",
    origin: "Myra, Lycia (modern-day Turkey)",
    attire: "Bishop's mitre and crimson or plum ecclesiastical robes",
    role: "Protector of children, sailors, and families in quiet need",
    story:
      "Celebrated on December 6 across early Christian communities, Nicholas of Myra became known through centuries of hagiography for discreet generosity—leaving coins in shoes and offering aid without seeking praise.",
    signatureDetail:
      "Three golden spheres or coins, symbolizing quiet midnight charity.",
    image: "/images/gallery/hearth-study.webp",
    imageAlt:
      "Lantern-lit archival study evoking early winter manuscripts",
  },
  {
    id: "sinterklaas",
    stepNumber: 2,
    name: "Sinterklaas",
    era: "16th – 18th Century",
    origin: "The Netherlands & New Amsterdam",
    attire: "Tall red bishop's tabard, golden crosier, and flowing white beard",
    role: "Winter gift-bringer arriving by ship to fill wooden shoes",
    story:
      "Dutch communities preserved Saint Nicholas's name as Sinterklaas—short for Sint Nikolaas—and carried the beloved December tradition across the Atlantic to New Amsterdam, laying the linguistic root for 'Santa Claus'.",
    signatureDetail:
      "Children leave hay and carrots inside clogs beside the hearth for his white horse.",
    image: "/images/gallery/winter-outpost.webp",
    imageAlt:
      "Snowy timber winter outpost illuminated by warm lantern glow",
  },
  {
    id: "father-christmas",
    stepNumber: 3,
    name: "Father Christmas",
    era: "17th – 19th Century",
    origin: "England",
    attire: "Fur-lined evergreen or scarlet cloak crowned with holly and ivy",
    role: "Personification of hospitality, feasting, carols, and winter cheer",
    story:
      "Originally a jolly English emblem of midwinter good cheer and open-hearth hospitality, Father Christmas gradually blended with Saint Nicholas in Victorian households to focus on family generosity and children's gifts.",
    signatureDetail:
      "A holly wreath and glowing lantern welcoming neighbors out of the snow.",
    image: "/images/pillars/cottage.webp",
    imageAlt:
      "Warmly lit timber cottage nestled beneath snow-laden winter pines",
  },
  {
    id: "victorian-santa",
    stepNumber: 4,
    name: "Victorian Santa",
    era: "1860s – 1890s",
    origin: "United States & Illustrated Press",
    attire: "Fur-trimmed suit with brass-buckled belt and workshop satchel",
    role: "North Pole toymaker managing wish letters and sleigh dispatch",
    story:
      "From the 1860s onward, illustrator Thomas Nast drew Santa in Harper's Weekly for more than two decades, establishing his North Pole workshop, busy elves, mailbag of children's letters, and list-checking ledger.",
    signatureDetail:
      "The brass-hinged workshop ledger and North Pole postbox.",
    image: "/images/wonderland/wishlist-santa.webp",
    imageAlt:
      "Santa Claus reviewing an evergreen wish list ledger beside a trimmed Christmas tree",
  },
  {
    id: "modern-santa",
    stepNumber: 5,
    name: "Modern Santa Claus",
    era: "1930s – Present",
    origin: "Global Holiday Culture",
    attire: "Vibrant crimson coat with snow-white fur trim, black boots, and warm smile",
    role: "Worldwide symbol of generosity, storytelling, and Christmas Eve wonder",
    story:
      "Bringing together Saint Nicholas's kindness, Sinterklaas's hearth magic, Father Christmas's hospitality, and Victorian workshop craft, modern Santa Claus remains an unmistakable icon of winter wonder across time zones.",
    signatureDetail:
      "A sleigh guided by nine reindeer—led by Rudolph—through northern twilight.",
    image: "/images/characters/santa.webp",
    imageAlt:
      "Modern Santa Claus standing beside his wooden sleigh and reindeer team at winter dawn",
  },
];
