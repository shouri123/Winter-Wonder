export type WorldCountryId =
  | "germany"
  | "japan"
  | "mexico"
  | "sweden"
  | "philippines"
  | "india";

export interface WorldCountry {
  id: WorldCountryId;
  name: string;
  region: string;
  celebrationTitle: string;
  traditions: string;
  traditionalFood: string;
  localCelebrations: string;
  uniqueCustoms: string;
  historicalBackground: string;
  mapX: number;
  mapY: number;
  stampLabel: string;
}

export const WORLD_COUNTRIES: readonly WorldCountry[] = [
  {
    id: "germany",
    name: "Germany",
    region: "Central Europe",
    celebrationTitle: "Christkindlmarkt & Advent Traditions",
    traditions:
      "Families light four candles on an evergreen Adventskranz across the four Sundays of Advent, spin wooden Weihnachtspyramiden warmed by candlelight, and gather around a glass-and-straw-trimmed Tannenbaum on Heiligabend.",
    traditionalFood:
      "Cinnamon-roasted Gebrannte Mandeln almonds, spiced Nuremberg Lebkuchen honey cakes, sugar-dusted Dresdner Stollen fruit loaf, and steaming mugs of spiced Kinderpunsch or Glühwein.",
    localCelebrations:
      "Historic Christkindlmärkte in Nuremberg, Dresden, and Munich fill medieval squares with timber stalls, brass ensembles, woodcarvers, and glowing Herrnhut Moravian stars.",
    uniqueCustoms:
      "On the evening of December 5 before Nikolaustag, children polish their winter boots and set them outside the front door for Saint Nicholas to fill with clementines, walnuts, and chocolate.",
    historicalBackground:
      "Documented winter markets date back to Dresden's Striezelmarkt in 1434, while 16th-century Rhineland evergreen tree customs gradually inspired decorated indoor Christmas trees worldwide.",
    mapX: 51,
    mapY: 26,
    stampLabel: "Nuremberg · Christkindlmarkt",
  },
  {
    id: "japan",
    name: "Japan",
    region: "East Asia",
    celebrationTitle: "Winter Illuminations & Kurisumasu Keki",
    traditions:
      "Celebrated as a joyful seasonal festival of light, music, and warmth rather than a religious observance, December across Japan centers on evening city illuminations, gift exchanges, and neighborhood bakery traditions.",
    traditionalFood:
      "Kurisumasu Keki—an airy sponge cake layered with fresh whipped cream and bright red strawberries—alongside golden fried chicken dinners pre-ordered weeks before Christmas Eve.",
    localCelebrations:
      "Boulevards in Tokyo's Marunouchi and Roppongi districts, Osaka's Festival of the Lights, and Kobe Luminarie shimmer beneath hundreds of thousands of blue, amber, and frost-white lanterns.",
    uniqueCustoms:
      "Christmas Eve is cherished as a warm evening out for couples and close friends, while patisseries craft miniature chocolate-and-strawberry cakes packaged like festive keepsake boxes.",
    historicalBackground:
      "Tokyo's Ginza confectioners introduced Western-style Kurisumasu Keki in 1910; by the 1950s, strawberry-and-cream sponge cakes and orchestral performances of Beethoven's Ninth Symphony anchored Japan's winter season.",
    mapX: 89,
    mapY: 33,
    stampLabel: "Tokyo · Winter Illuminations",
  },
  {
    id: "mexico",
    name: "Mexico",
    region: "North America",
    celebrationTitle: "Las Posadas, Piñatas & Nochebuena",
    traditions:
      "From December 16 to December 24, neighborhoods celebrate nine nights of Las Posadas—candlelit processions reenacting the search for shelter with traditional call-and-response verses, carols, and warm hospitality.",
    traditionalFood:
      "Steaming ponche navideño simmered with tejocote, hibiscus, cinnamon, and sugarcane, served alongside festive tamales, bacalao a la vizcaína, romeritos, and crisp cinnamon-sugar buñuelos.",
    localCelebrations:
      "Plazas from Oaxaca to Puebla and Mexico City glow with elaborate Nacimiento nativity tableaux, crimson Nochebuena (poinsettia) blooms, and Oaxaca's December 23 Noche de los Rábanos carving festival.",
    uniqueCustoms:
      "Each Posada gathering ends with breaking a seven-pointed star piñata filled with mandarins, sugarcane pieces, peanuts, and sweets—symbolizing shared abundance and joy.",
    historicalBackground:
      "Sixteenth-century friars in central Mexico blended winter solstice gatherings with nine-day Posadas pageants, while the indigenous crimson cuetlaxóchitl (Nochebuena flower) became a beloved holiday emblem worldwide.",
    mapX: 20,
    mapY: 45,
    stampLabel: "Oaxaca · Las Posadas",
  },
  {
    id: "sweden",
    name: "Sweden",
    region: "Northern Europe",
    celebrationTitle: "St. Lucia Processions & Julbord",
    traditions:
      "From Luciadagen on December 13 through Julafton on December 24, Swedish homes brighten long Nordic midwinter nights with seven-branched window candelabras, woven straw Julbock goats, and glowing paper Advent stars.",
    traditionalFood:
      "A traditional Julbord buffet featuring saffron-golden Lussekatter buns curled with raisins, crisp cardamom pepparkakor snaps, glazed Christmas ham, pickled herring, and spiced almond glögg.",
    localCelebrations:
      "Town halls, schools, and cathedrals open dawn with serene Luciatåg choral processions—led by Lucia in a white gown and candlelit crown, followed by star boys (stjärngossar) and gingerbread attendants.",
    uniqueCustoms:
      "Families exchange wrapped julklappar presents on Christmas Eve afternoon, attaching playful four-line rhyming riddles (julrim) to each parcel so recipients guess what is inside before unwrapping.",
    historicalBackground:
      "Blending ancient midwinter light customs with stories of Saint Lucy of Syracuse, modern candlelit Lucia processions took shape in western Sweden in the 1700s before becoming a nationwide tradition in 1927.",
    mapX: 55,
    mapY: 16,
    stampLabel: "Stockholm · St. Lucia",
  },
  {
    id: "philippines",
    name: "Philippines",
    region: "Southeast Asia",
    celebrationTitle: "Ligligan Parul & Simbang Gabi",
    traditions:
      "Home to one of the world's longest festive seasons beginning in September, Filipino streets and homes glow with handcrafted star-shaped parol lanterns made of bamboo, capiz shell, and stained paper.",
    traditionalFood:
      "Bamboo-steamed purple puto bumbóng topped with butter, muscovado sugar, and grated coconut, paired with clay-pot bibingka baked on banana leaves and warm salabat ginger tea.",
    localCelebrations:
      "San Fernando, Pampanga—honored as the Christmas Capital of the Philippines—stages Ligligan Parul (the Giant Lantern Festival), illuminating the night with 20-foot choreographed kaleidoscopic lanterns.",
    uniqueCustoms:
      "Communities rise before daybreak for Simbang Gabi, nine consecutive dawn Masses from December 16 through 24, sharing freshly baked bibingka and thick tsokolate outside illuminated churches afterward.",
    historicalBackground:
      "Early bamboo-and-paper parol lanterns (named from the Spanish farol) guided villagers down dark rural paths to pre-dawn Simbang Gabi services; in 1908, San Fernando artisans turned lantern craft into a grand civic celebration.",
    mapX: 83,
    mapY: 48,
    stampLabel: "San Fernando · Giant Lanterns",
  },
  {
    id: "india",
    name: "India",
    region: "South Asia",
    celebrationTitle: "Goa, Kolkata & Northeast India",
    traditions:
      "Across India's varied regions, Christmas unites Goa's coastal heritage, Kolkata's winter festival avenues, and the hilltop choral gatherings of Northeast India—centered on handmade star lanterns, midnight services, and open-door neighborliness.",
    traditionalFood:
      "Goan multi-layered bebinca pudding and crispy neureos turnovers, rich spiced fruit plum cake from Kolkata's Park Street bakeries, and shared Bada Khana winter community feasts across the Northeast hills.",
    localCelebrations:
      "In Goa, whitewashed parishes and palm-lined lanes glow with bamboo stars and carolers; Kolkata's Park Street lights up as a bustling winter promenade; and in Shillong, Aizawl, and Kohima, hill choirs sing four-part harmonies into the night.",
    uniqueCustoms:
      "Households hang luminous paper nakshatra star lanterns from balconies, decorate mango or banana trees alongside evergreens, and deliver festive Kuswar sweet trays to neighbors across every community.",
    historicalBackground:
      "Centuries of distinct regional culture—16th-century Goan liturgical music, 19th-century Kolkata confectionery traditions along Park Street, and vibrant choral heritage in Meghalaya, Mizoram, and Nagaland—shaped India's rich Christmas tapestry.",
    mapX: 71,
    mapY: 44,
    stampLabel: "Goa · Kolkata · Shillong",
  },
];
