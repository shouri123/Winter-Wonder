export type CardTemplateId =
  | "northlight-pine"
  | "hearthlight-paper"
  | "berry-solstice";

export type CardLayoutId = "classic" | "editorial";

export interface CardTemplate {
  id: CardTemplateId;
  name: string;
  subtitle: string;
  bgHex: string;
  panelHex: string;
  borderHex: string;
  textHex: string;
  mutedHex: string;
  accentHex: string;
}

export interface CardDraft {
  templateId: CardTemplateId;
  layoutId: CardLayoutId;
  recipient: string;
  message: string;
  signature: string;
}

export const CARD_TEMPLATES: CardTemplate[] = [
  {
    id: "northlight-pine",
    name: "Midnight Starlight",
    subtitle: "Cobalt night & lantern gold",
    bgHex: "#0A1324",
    panelHex: "#131C2D",
    borderHex: "rgba(242, 190, 106, 0.48)",
    textHex: "#DAE2FA",
    mutedHex: "#BEC6DE",
    accentHex: "#F2BE6A",
  },
  {
    id: "hearthlight-paper",
    name: "Hearthlight Paper",
    subtitle: "Vintage North Pole parchment & crimson",
    bgHex: "#EFE1C6",
    panelHex: "#FBF9F5",
    borderHex: "rgba(164, 30, 34, 0.35)",
    textHex: "#3A2315",
    mutedHex: "#6B4E37",
    accentHex: "#A41E22",
  },
  {
    id: "berry-solstice",
    name: "Evergreen & Crimson",
    subtitle: "Alpine pine & warm gold seal",
    bgHex: "#1A4331",
    panelHex: "#24513D",
    borderHex: "rgba(242, 190, 106, 0.48)",
    textHex: "#E6F4EC",
    mutedHex: "#A1D1B7",
    accentHex: "#F2BE6A",
  },
];

export const CARD_LAYOUTS: Array<{
  id: CardLayoutId;
  name: string;
  description: string;
}> = [
  {
    id: "classic",
    name: "Classic Centered",
    description: "Balanced keepsake stationery composition",
  },
  {
    id: "editorial",
    name: "Editorial Folio",
    description: "Left-aligned North Pole dispatch with vertical rule",
  },
];

export const DEFAULT_CARD_DRAFT: CardDraft = {
  templateId: "hearthlight-paper",
  layoutId: "classic",
  recipient: "Dear Friend,",
  message:
    "Wishing you starlit winter skies, warm hearthlight, and joyful days ahead throughout the season.",
  signature: "Warmly, North Pole Outpost",
};

export function getCardTemplate(id: CardTemplateId): CardTemplate {
  return (
    CARD_TEMPLATES.find((t) => t.id === id) ?? CARD_TEMPLATES[0]
  );
}
