import type { RecipeItem } from "@/types/content";

export const RECIPES: RecipeItem[] = [
  {
    id: "gingerbread",
    title: "Spiced Gingerbread Latte",
    note: "Warm & Spicy · 10 min",
    summary:
      "Dark espresso folded into steamed milk, molasses-ginger syrup, and freshly grated nutmeg.",
    image: "/images/recipes/gingerbread-latte.webp",
    alt: "Overhead view of a stoneware mug of spiced gingerbread latte dusted with cinnamon beside a star anise pod on dark timber",
    prepTime: "10 minutes",
    ingredients: [
      "2 shots freshly pulled espresso (or strong dark roast)",
      "1 cup steamed whole milk or oat milk",
      "2 tbsp molasses-gingerbread syrup",
      "Pinch of ground cinnamon, clove, and freshly grated nutmeg",
      "Lightly whipped cream (optional)",
    ],
    instructions: [
      "Warm a heavy ceramic mug and pull two shots of espresso directly inside.",
      "Stir in the gingerbread syrup until smooth and aromatic.",
      "Pour in steamed milk, holding back the foam briefly, then spoon foam over top.",
      "Finish with nutmeg and cinnamon dust; serve immediately while steaming.",
    ],
  },
  {
    id: "macarons",
    title: "Snowy Peppermint Macarons",
    note: "Crisp & Delicate · 45 min",
    summary:
      "Almond meringue shells sandwiching cool white-chocolate peppermint ganache and crushed candy flakes.",
    image: "/images/recipes/snowy-macarons.webp",
    alt: "Three snow-white French macarons filled with peppermint white-chocolate ganache on dark slate beside a sprig of pine",
    prepTime: "45 minutes + resting",
    ingredients: [
      "100 g finely ground almond flour",
      "100 g powdered sugar, sifted twice",
      "2 large egg whites at room temperature",
      "50 g fine granulated sugar",
      "120 g white chocolate peppermint ganache & crushed peppermint dust",
    ],
    instructions: [
      "Sift almond flour and powdered sugar together to remove any coarse almond bits.",
      "Whip egg whites to soft peaks, slowly adding granulated sugar until glossy and stiff.",
      "Fold dry ingredients carefully until the batter falls in thick, slow ribbons.",
      "Pipe small rounds onto parchment, rest 30 minutes until dry to the touch, and bake at 150 °C (300 °F) for 15 minutes.",
      "Cool completely before sandwiching with chilled peppermint ganache.",
    ],
  },
];
