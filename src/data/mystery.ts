export type MysteryPuzzleKind =
  | "brass-key-lock"
  | "reindeer-flight-dial"
  | "clocktower-sequence";

export interface MysteryClue {
  id: string;
  source: string;
  text: string;
}

export interface MysteryChapter {
  chapterNumber: 1 | 2 | 3;
  id: string;
  title: string;
  subtitle: string;
  setting: string;
  narrative: string;
  puzzleKind: MysteryPuzzleKind;
  clues: readonly MysteryClue[];
  hint: string;
  solution: readonly string[];
  solvedNote: string;
}

export interface TriviaQuestion {
  id: string;
  topic: string;
  question: string;
  options: readonly [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export const MYSTERY_CHAPTERS: readonly MysteryChapter[] = [
  {
    chapterNumber: 1,
    id: "missing-brass-key",
    title: "Chapter 1 — The Missing Brass Key",
    subtitle: "Workshop Ledger Lock",
    setting: "Santa's Timber Workshop",
    narrative:
      "Minutes before the sleigh inspection, Mrs. Claus discovers that the brass ledger chest holding the midnight flight scroll is locked—and the spare key tag has been tucked behind three workshop clues.",
    puzzleKind: "brass-key-lock",
    clues: [
      {
        id: "ch1-clue-1",
        source: "Watchmaker's Bench",
        text: "The first brass notch aligns with 12 — the hour the workshop bells chime at midday.",
      },
      {
        id: "ch1-clue-2",
        source: "Brass Key Tag",
        text: "The second notch is set to 24 — the evening of December 24 when the sleigh departs.",
      },
      {
        id: "ch1-clue-3",
        source: "Hearth Mantle Carving",
        text: "The final notch clicks into 25 — Christmas morning when every brass seal opens.",
      },
    ],
    hint: "Read the bold dates and hours across the three workshop notes in order: 12, 24, and 25.",
    solution: ["12", "24", "25"],
    solvedNote:
      "With a crisp brass click, the ledger chest opens—revealing a silver flight compass pointing toward the Reindeer Barn.",
  },
  {
    chapterNumber: 2,
    id: "reindeer-flight-cipher",
    title: "Chapter 2 — The Reindeer Flight Cipher",
    subtitle: "Starlight Harness Dial",
    setting: "North Pole Reindeer Barn",
    narrative:
      "Inside the chest lies a frosted flight cipher. To uncover where the secret observatory key is kept, arrange the three-reindeer formation in the exact order recorded in the barn logbook.",
    puzzleKind: "reindeer-flight-dial",
    clues: [
      {
        id: "ch2-clue-1",
        source: "Navigator's Log",
        text: "Slot 1 belongs to Dasher, setting the opening pace across clear polar ice.",
      },
      {
        id: "ch2-clue-2",
        source: "Crosswind Chart",
        text: "Slot 2 belongs to Dancer, steadying the sleigh through high mountain gusts.",
      },
      {
        id: "ch2-clue-3",
        source: "Storm Beacon Note",
        text: "Slot 3 belongs to Rudolph, guiding the team with his steady crimson beacon.",
      },
    ],
    hint: "Select Dasher first, Dancer second, and Rudolph third on the Reindeer Flight Dial.",
    solution: ["Dasher", "Dancer", "Rudolph"],
    solvedNote:
      "The silver dial spins into alignment and stamps a hidden clocktower seal onto the parchment.",
  },
  {
    chapterNumber: 3,
    id: "santas-secret-room",
    title: "Chapter 3 — Santa's Secret Room",
    subtitle: "Clocktower Midnight Sequence",
    setting: "North Pole Clocktower Belfry",
    narrative:
      "Behind the clocktower's evergreen archway stands a recessed oak door with four carved chime plates. Sound the three midnight chimes in sequence to open Santa's Secret Map Room.",
    puzzleKind: "clocktower-sequence",
    clues: [
      {
        id: "ch3-clue-1",
        source: "Belfry Plaque",
        text: "Strike Lantern first so warm golden light fills the spiral stairwell.",
      },
      {
        id: "ch3-clue-2",
        source: "Chime Ledger",
        text: "Sound Bell second so the workshop elves hear the departure signal.",
      },
      {
        id: "ch3-clue-3",
        source: "Midnight Seal",
        text: "Place Star last as the clocktower hands meet at twelve.",
      },
    ],
    hint: "Enter the three chimes in order: Lantern, then Bell, then Star.",
    solution: ["Lantern", "Bell", "Star"],
    solvedNote:
      "The oak doors swing wide into Santa's Secret Map Room, revealing the brass globe, warm cocoa kettle, and the Mystery Solver seal!",
  },
];

export const HISTORY_TRIVIA_QUESTIONS: readonly TriviaQuestion[] = [
  {
    id: "q-1823-poem",
    topic: "1823 Verse",
    question:
      "Which 1823 poem first popularized the rooftop sleigh and eight named reindeer?",
    options: [
      "A Visit from St. Nicholas",
      "A Christmas Carol",
      "The Nutcracker",
      "Winter Solstice Song",
    ],
    correctIndex: 0,
    explanation:
      "Published in the Troy Sentinel in December 1823 and later attributed to Clement Clarke Moore, 'A Visit from St. Nicholas' introduced the rooftop sleigh and eight named reindeer.",
  },
  {
    id: "q-1843-london",
    topic: "Victorian Print",
    question:
      "In which year were both Charles Dickens's A Christmas Carol and Sir Henry Cole's first commercial Christmas cards released?",
    options: ["1843", "1776", "1892", "1931"],
    correctIndex: 0,
    explanation:
      "Both Dickens's novella and Sir Henry Cole's illustrated holiday card debuted in London in December 1843.",
  },
  {
    id: "q-16c-tree",
    topic: "Evergreen Customs",
    question:
      "Which country popularized indoor decorated evergreen Christmas trees in the 16th century?",
    options: ["Germany", "Norway", "Scotland", "Ireland"],
    correctIndex: 0,
    explanation:
      "Sixteenth-century Rhineland communities in Germany brought decorated fir trees indoors before the custom spread across Britain and North America.",
  },
  {
    id: "q-sinterklaas",
    topic: "Santa Evolution",
    question:
      "In the Netherlands, which traditional winter gift-bringer inspired the name 'Santa Claus'?",
    options: ["Sinterklaas", "Father Time", "Old Man Winter", "Pere Fouettard"],
    correctIndex: 0,
    explanation:
      "Dutch communities preserved Saint Nicholas as Sinterklaas, whose name evolved into 'Santa Claus' in New Amsterdam and North America.",
  },
  {
    id: "q-japan-cake",
    topic: "Around the World",
    question:
      "In Japan, which festive bakery confection—an airy sponge cake layered with whipped cream and strawberries—is traditionally shared on Christmas Eve?",
    options: [
      "Kurisumasu Keki",
      "Dresdner Stollen",
      "Lussekatter",
      "Bibingka",
    ],
    correctIndex: 0,
    explanation:
      "Introduced by Tokyo confectioners in 1910, strawberry-and-cream Kurisumasu Keki remains a signature Christmas Eve treat across Japan.",
  },
];
