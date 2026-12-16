export type SnowGlobeCenterpiece =
  | "cottage"
  | "pine"
  | "gingerbread"
  | "sleigh";

export type SnowGlobeCompanion =
  | "snowman"
  | "reindeer"
  | "lantern"
  | "gifts";

export type SnowGlobeBaseStyle = "evergreen" | "crimson" | "ivory";

export type SnowGlobeMode = "gentle" | "blizzard" | "gold";

export interface SnowGlobeConfig {
  centerpiece: SnowGlobeCenterpiece;
  companion: SnowGlobeCompanion;
  baseStyle: SnowGlobeBaseStyle;
  snowMode: SnowGlobeMode;
  plaqueText: string;
}

export interface SavedSnowGlobe extends SnowGlobeConfig {
  id: string;
  createdAt: string;
}

export interface SnowGlobeRenderOptions {
  size?: number;
  swirlPhase?: number;
  burstIntensity?: number;
  reducedMotion?: boolean;
}

export type SnowGlobeExportResult =
  | { ok: true; blob: Blob }
  | { ok: true; dataUrl: string }
  | { ok: false; reason: string };

export const SNOW_GLOBE_STORAGE_KEY = "ww:saved-snow-globes";
export const MAX_SAVED_SNOW_GLOBES = 6;
export const SNOW_GLOBE_PLAQUE_MAX_LENGTH = 24;
export const SNOW_GLOBE_EXPORT_SIZE = 960;

export const SNOW_GLOBE_CENTERPIECES: ReadonlyArray<{
  id: SnowGlobeCenterpiece;
  label: string;
  caption: string;
}> = [
  { id: "cottage", label: "Alpine Cottage", caption: "Warm timber hearth" },
  { id: "pine", label: "Starlit Pine", caption: "Frosted evergreen" },
  {
    id: "gingerbread",
    label: "Gingerbread House",
    caption: "Iced sugar roof",
  },
  { id: "sleigh", label: "Santa's Sleigh", caption: "Brass runners" },
];

export const SNOW_GLOBE_COMPANIONS: ReadonlyArray<{
  id: SnowGlobeCompanion;
  label: string;
  caption: string;
}> = [
  { id: "snowman", label: "Scarf Snowman", caption: "Crimson knit scarf" },
  { id: "reindeer", label: "Prancing Reindeer", caption: "Northlight antlers" },
  { id: "lantern", label: "Brass Lantern", caption: "Golden pathway glow" },
  { id: "gifts", label: "Stacked Gifts", caption: "Ribboned parcels" },
];

export const SNOW_GLOBE_BASE_STYLES: ReadonlyArray<{
  id: SnowGlobeBaseStyle;
  label: string;
  caption: string;
  tokenBg: string;
}> = [
  {
    id: "evergreen",
    label: "Evergreen Lacquer",
    caption: "Deep pine & brass",
    tokenBg: "bg-[var(--color-green)]",
  },
  {
    id: "crimson",
    label: "Crimson Enamel",
    caption: "Festive atelier red",
    tokenBg: "bg-[var(--color-red)]",
  },
  {
    id: "ivory",
    label: "Warm Ivory",
    caption: "Birch & gilt trim",
    tokenBg: "bg-[var(--color-surface-warm)]",
  },
];

export const SNOW_GLOBE_MODES: ReadonlyArray<{
  id: SnowGlobeMode;
  label: string;
  caption: string;
}> = [
  { id: "gentle", label: "Gentle Drift", caption: "Calm winter flurries" },
  {
    id: "blizzard",
    label: "Swirling Blizzard",
    caption: "Dense polar gusts",
  },
  {
    id: "gold",
    label: "Starlight Gold",
    caption: "Gilded festive sparkle",
  },
];

export const DEFAULT_SNOW_GLOBE_CONFIG: SnowGlobeConfig = {
  centerpiece: "cottage",
  companion: "snowman",
  baseStyle: "evergreen",
  snowMode: "gentle",
  plaqueText: "Winter Wonder 2026",
};

const VALID_CENTERPIECES = new Set<SnowGlobeCenterpiece>([
  "cottage",
  "pine",
  "gingerbread",
  "sleigh",
]);
const VALID_COMPANIONS = new Set<SnowGlobeCompanion>([
  "snowman",
  "reindeer",
  "lantern",
  "gifts",
]);
const VALID_BASE_STYLES = new Set<SnowGlobeBaseStyle>([
  "evergreen",
  "crimson",
  "ivory",
]);
const VALID_SNOW_MODES = new Set<SnowGlobeMode>(["gentle", "blizzard", "gold"]);

function cleanPlaqueText(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw.replace(/[\u0000-\u001F\u007F]/g, "").slice(0, SNOW_GLOBE_PLAQUE_MAX_LENGTH);
}

export function sanitizeSnowGlobeConfig(
  input: Partial<SnowGlobeConfig>
): SnowGlobeConfig {
  return {
    centerpiece:
      input.centerpiece && VALID_CENTERPIECES.has(input.centerpiece)
        ? input.centerpiece
        : DEFAULT_SNOW_GLOBE_CONFIG.centerpiece,
    companion:
      input.companion && VALID_COMPANIONS.has(input.companion)
        ? input.companion
        : DEFAULT_SNOW_GLOBE_CONFIG.companion,
    baseStyle:
      input.baseStyle && VALID_BASE_STYLES.has(input.baseStyle)
        ? input.baseStyle
        : DEFAULT_SNOW_GLOBE_CONFIG.baseStyle,
    snowMode:
      input.snowMode && VALID_SNOW_MODES.has(input.snowMode)
        ? input.snowMode
        : DEFAULT_SNOW_GLOBE_CONFIG.snowMode,
    plaqueText: cleanPlaqueText(
      input.plaqueText ?? DEFAULT_SNOW_GLOBE_CONFIG.plaqueText
    ),
  };
}

export function isSavedSnowGlobeList(value: unknown): value is SavedSnowGlobe[] {
  if (!Array.isArray(value)) return false;
  return value.every((item) => {
    if (typeof item !== "object" || item === null) return false;
    const candidate = item as Partial<SavedSnowGlobe>;
    return (
      typeof candidate.id === "string" &&
      typeof candidate.createdAt === "string" &&
      typeof candidate.plaqueText === "string" &&
      typeof candidate.centerpiece === "string" &&
      VALID_CENTERPIECES.has(candidate.centerpiece as SnowGlobeCenterpiece) &&
      typeof candidate.companion === "string" &&
      VALID_COMPANIONS.has(candidate.companion as SnowGlobeCompanion) &&
      typeof candidate.baseStyle === "string" &&
      VALID_BASE_STYLES.has(candidate.baseStyle as SnowGlobeBaseStyle) &&
      typeof candidate.snowMode === "string" &&
      VALID_SNOW_MODES.has(candidate.snowMode as SnowGlobeMode)
    );
  });
}

const PALETTE = {
  paper: "#FFFEFA",
  ivory: "#FFF8ED",
  border: "#EEE7DC",
  borderStrong: "#D8CFC0",
  ink: "#181818",
  muted: "#5F5B53",
  green: "#145334",
  greenDeep: "#123B2A",
  red: "#C62828",
  redDeep: "#A91F2A",
  gold: "#D9A441",
  goldBright: "#F4BE62",
  skyTop: "#123B2A",
  skyMid: "#1B523B",
  skyHorizon: "#DCEBE2",
  snow: "#FFFFFF",
  gingerbread: "#A86434",
  gingerbreadDark: "#7C4520",
  wood: "#6B4423",
  warmGlow: "#F8D784",
} as const;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawCenterpiece(
  ctx: CanvasRenderingContext2D,
  centerpiece: SnowGlobeCenterpiece,
  cx: number,
  groundY: number,
  scale: number
) {
  ctx.save();
  ctx.translate(cx, groundY);
  ctx.scale(scale, scale);

  if (centerpiece === "cottage") {
    // Timber body
    ctx.fillStyle = PALETTE.ivory;
    ctx.fillRect(-58, -76, 116, 76);
    ctx.strokeStyle = PALETTE.wood;
    ctx.lineWidth = 3;
    ctx.strokeRect(-58, -76, 116, 76);

    // Chimney
    ctx.fillStyle = PALETTE.redDeep;
    ctx.fillRect(26, -124, 18, 40);

    // Roof + snow cap
    ctx.beginPath();
    ctx.moveTo(-72, -74);
    ctx.lineTo(0, -132);
    ctx.lineTo(72, -74);
    ctx.closePath();
    ctx.fillStyle = PALETTE.red;
    ctx.fill();
    ctx.strokeStyle = PALETTE.snow;
    ctx.lineWidth = 7;
    ctx.stroke();

    // Door & glowing windows
    ctx.fillStyle = PALETTE.green;
    drawRoundedRect(ctx, -15, -46, 30, 46, 10);
    ctx.fill();

    ctx.fillStyle = PALETTE.warmGlow;
    ctx.fillRect(-44, -56, 20, 20);
    ctx.fillRect(24, -56, 20, 20);
    ctx.strokeStyle = PALETTE.wood;
    ctx.lineWidth = 2;
    ctx.strokeRect(-44, -56, 20, 20);
    ctx.strokeRect(24, -56, 20, 20);
  } else if (centerpiece === "pine") {
    // Trunk
    ctx.fillStyle = PALETTE.wood;
    ctx.fillRect(-10, -28, 20, 28);

    // Layered pine boughs
    const tiers = [
      { y: -24, w: 72, h: 52 },
      { y: -56, w: 58, h: 48 },
      { y: -88, w: 42, h: 44 },
    ];
    for (const tier of tiers) {
      ctx.beginPath();
      ctx.moveTo(-tier.w, tier.y);
      ctx.lineTo(0, tier.y - tier.h);
      ctx.lineTo(tier.w, tier.y);
      ctx.closePath();
      ctx.fillStyle = PALETTE.green;
      ctx.fill();
      ctx.strokeStyle = PALETTE.snow;
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // Ornaments
    const ornaments = [
      { x: -24, y: -36, c: PALETTE.red },
      { x: 26, y: -34, c: PALETTE.goldBright },
      { x: -12, y: -70, c: PALETTE.goldBright },
      { x: 16, y: -66, c: PALETTE.red },
    ];
    for (const orb of ornaments) {
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = orb.c;
      ctx.fill();
    }

    // Top star
    ctx.beginPath();
    ctx.arc(0, -138, 10, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.goldBright;
    ctx.fill();
  } else if (centerpiece === "gingerbread") {
    // Baked walls
    ctx.fillStyle = PALETTE.gingerbread;
    ctx.fillRect(-56, -74, 112, 74);
    ctx.strokeStyle = PALETTE.snow;
    ctx.lineWidth = 3;
    ctx.strokeRect(-56, -74, 112, 74);

    // Iced roof
    ctx.beginPath();
    ctx.moveTo(-68, -74);
    ctx.lineTo(0, -130);
    ctx.lineTo(68, -74);
    ctx.closePath();
    ctx.fillStyle = PALETTE.gingerbreadDark;
    ctx.fill();
    ctx.strokeStyle = PALETTE.snow;
    ctx.lineWidth = 8;
    ctx.stroke();

    // Candy door + peppermint accents
    ctx.fillStyle = PALETTE.red;
    drawRoundedRect(ctx, -15, -46, 30, 46, 12);
    ctx.fill();
    ctx.strokeStyle = PALETTE.snow;
    ctx.lineWidth = 3;
    ctx.stroke();

    for (const px of [-38, -19, 0, 19, 38]) {
      ctx.beginPath();
      ctx.arc(px, -74, 5, 0, Math.PI * 2);
      ctx.fillStyle = px % 2 === 0 ? PALETTE.red : PALETTE.green;
      ctx.fill();
    }
  } else {
    // Santa's Sleigh
    ctx.strokeStyle = PALETTE.goldBright;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-66, -8);
    ctx.quadraticCurveTo(-84, -14, -78, -28);
    ctx.moveTo(-68, -8);
    ctx.lineTo(64, -8);
    ctx.quadraticCurveTo(84, -8, 86, -24);
    ctx.stroke();

    // Sleigh body
    ctx.beginPath();
    ctx.moveTo(-54, -16);
    ctx.lineTo(-64, -64);
    ctx.quadraticCurveTo(-20, -48, 22, -52);
    ctx.lineTo(54, -44);
    ctx.quadraticCurveTo(66, -24, 46, -16);
    ctx.closePath();
    ctx.fillStyle = PALETTE.red;
    ctx.fill();
    ctx.strokeStyle = PALETTE.goldBright;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Gift bag inside sleigh
    ctx.beginPath();
    ctx.arc(-20, -68, 20, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.green;
    ctx.fill();
  }

  ctx.restore();
}

function drawCompanion(
  ctx: CanvasRenderingContext2D,
  companion: SnowGlobeCompanion,
  cx: number,
  groundY: number,
  scale: number
) {
  ctx.save();
  ctx.translate(cx, groundY);
  ctx.scale(scale, scale);

  if (companion === "snowman") {
    ctx.fillStyle = PALETTE.snow;
    ctx.strokeStyle = PALETTE.borderStrong;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -18, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, -46, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Scarf & hat
    ctx.fillStyle = PALETTE.red;
    ctx.fillRect(-13, -36, 26, 7);
    ctx.fillRect(4, -34, 7, 16);
    ctx.fillStyle = PALETTE.greenDeep;
    ctx.fillRect(-14, -62, 28, 5);
    ctx.fillRect(-9, -76, 18, 15);
  } else if (companion === "reindeer") {
    // Body & legs
    ctx.fillStyle = PALETTE.gingerbread;
    drawRoundedRect(ctx, -20, -44, 38, 22, 9);
    ctx.fill();
    ctx.fillRect(-16, -24, 6, 24);
    ctx.fillRect(8, -24, 6, 24);

    // Neck & head
    ctx.fillRect(10, -62, 10, 24);
    ctx.beginPath();
    ctx.ellipse(20, -64, 13, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Crimson nose & antlers
    ctx.beginPath();
    ctx.arc(32, -64, 4, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.red;
    ctx.fill();

    ctx.strokeStyle = PALETTE.wood;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(14, -72);
    ctx.lineTo(10, -88);
    ctx.moveTo(12, -80);
    ctx.lineTo(20, -84);
    ctx.stroke();
  } else if (companion === "lantern") {
    // Post & warm lantern
    ctx.fillStyle = PALETTE.greenDeep;
    ctx.fillRect(-4, -74, 8, 74);
    ctx.fillRect(-14, -6, 28, 6);

    ctx.fillStyle = PALETTE.warmGlow;
    ctx.fillRect(-11, -94, 22, 22);
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 3;
    ctx.strokeRect(-11, -94, 22, 22);

    ctx.beginPath();
    ctx.moveTo(-15, -94);
    ctx.lineTo(0, -108);
    ctx.lineTo(15, -94);
    ctx.closePath();
    ctx.fillStyle = PALETTE.greenDeep;
    ctx.fill();
  } else {
    // Stacked gifts
    ctx.fillStyle = PALETTE.red;
    ctx.fillRect(-20, -28, 38, 28);
    ctx.fillStyle = PALETTE.goldBright;
    ctx.fillRect(-3, -28, 6, 28);

    ctx.fillStyle = PALETTE.green;
    ctx.fillRect(-14, -52, 28, 24);
    ctx.fillStyle = PALETTE.red;
    ctx.fillRect(-2, -52, 4, 24);
  }

  ctx.restore();
}

export function renderSnowGlobeToCanvas(
  canvas: HTMLCanvasElement,
  rawConfig: SnowGlobeConfig,
  options: SnowGlobeRenderOptions = {}
): boolean {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return false;
  }

  const config = sanitizeSnowGlobeConfig(rawConfig);
  const size = options.size ?? SNOW_GLOBE_EXPORT_SIZE;
  const swirlPhase = options.swirlPhase ?? 0;
  const burstIntensity = options.reducedMotion
    ? 0
    : Math.max(0, Math.min(1, options.burstIntensity ?? 0));

  canvas.width = size;
  canvas.height = size;

  const cx = size / 2;
  const globeCy = size * 0.43;
  const globeRadius = size * 0.34;

  // Background paper & subtle frame
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = PALETTE.ivory;
  drawRoundedRect(ctx, size * 0.04, size * 0.04, size * 0.92, size * 0.92, size * 0.04);
  ctx.fill();
  ctx.strokeStyle = PALETTE.border;
  ctx.lineWidth = Math.max(2, size * 0.003);
  ctx.stroke();

  // Clip inside glass sphere
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, globeCy, globeRadius, 0, Math.PI * 2);
  ctx.clip();

  // Winter sky inside globe
  const skyGrad = ctx.createLinearGradient(0, globeCy - globeRadius, 0, globeCy + globeRadius);
  skyGrad.addColorStop(0, PALETTE.skyTop);
  skyGrad.addColorStop(0.65, PALETTE.skyMid);
  skyGrad.addColorStop(1, PALETTE.skyHorizon);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(
    cx - globeRadius,
    globeCy - globeRadius,
    globeRadius * 2,
    globeRadius * 2
  );

  // Subtle stars
  for (let i = 0; i < 16; i += 1) {
    const angle = i * 2.1;
    const dist = globeRadius * (0.35 + ((i * 19) % 50) / 100);
    const sx = cx + Math.cos(angle) * dist;
    const sy = globeCy - globeRadius * 0.25 + Math.sin(angle) * dist * 0.48;
    ctx.beginPath();
    ctx.arc(sx, sy, size * 0.0028, 0, Math.PI * 2);
    ctx.fillStyle = i % 3 === 0 ? PALETTE.goldBright : PALETTE.snow;
    ctx.fill();
  }

  // Rolling snow hill floor inside sphere
  const groundY = globeCy + globeRadius * 0.46;
  ctx.beginPath();
  ctx.arc(cx, globeCy + globeRadius * 1.15, globeRadius * 1.05, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.snow;
  ctx.fill();

  // Centerpiece & companion
  const sceneScale = size / 720;
  drawCenterpiece(ctx, config.centerpiece, cx - globeRadius * 0.14, groundY, sceneScale);
  drawCompanion(ctx, config.companion, cx + globeRadius * 0.42, groundY + size * 0.015, sceneScale);

  // Snowflakes inside sphere
  const flakeCount =
    config.snowMode === "blizzard"
      ? 95
      : config.snowMode === "gold"
        ? 56
        : 44;
  const extraBurstCount = Math.round(burstIntensity * 34);
  const totalFlakes = flakeCount + extraBurstCount;

  for (let i = 0; i < totalFlakes; i += 1) {
    const seed = (i * 137.5) % 360;
    const rad = (seed * Math.PI) / 180 + swirlPhase * (1 + (i % 3) * 0.25);
    const radial = ((i * 43 + 17) % 88) / 100;
    const driftY = ((swirlPhase * 0.35 + i * 0.09) % 1) * 1.85 - 0.9;
    const fx = cx + Math.cos(rad) * globeRadius * radial;
    const fy = globeCy + driftY * globeRadius * 0.9;
    const r =
      size * (config.snowMode === "blizzard" ? 0.0045 : 0.0038) +
      (i % 3) * (size * 0.0011);

    ctx.beginPath();
    ctx.arc(fx, fy, r, 0, Math.PI * 2);
    ctx.fillStyle =
      config.snowMode === "gold"
        ? i % 2 === 0
          ? PALETTE.goldBright
          : PALETTE.snow
        : PALETTE.snow;
    ctx.globalAlpha = config.snowMode === "blizzard" ? 0.92 : 0.84;
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Glass reflection arc
  ctx.beginPath();
  ctx.arc(
    cx - globeRadius * 0.16,
    globeCy - globeRadius * 0.14,
    globeRadius * 0.72,
    Math.PI * 1.08,
    Math.PI * 1.52
  );
  ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
  ctx.lineWidth = size * 0.012;
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.restore();

  // Outer glass rim
  ctx.beginPath();
  ctx.arc(cx, globeCy, globeRadius, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.borderStrong;
  ctx.lineWidth = Math.max(3, size * 0.005);
  ctx.stroke();

  // Pedestal Base
  const baseFill =
    config.baseStyle === "crimson"
      ? PALETTE.red
      : config.baseStyle === "ivory"
        ? PALETTE.ivory
        : PALETTE.green;
  const baseStroke =
    config.baseStyle === "ivory" ? PALETTE.borderStrong : PALETTE.gold;

  const baseTopY = globeCy + globeRadius * 0.78;
  const baseW = globeRadius * 1.38;
  const baseH = size * 0.15;
  ctx.fillStyle = baseFill;
  drawRoundedRect(ctx, cx - baseW / 2, baseTopY, baseW, baseH, size * 0.028);
  ctx.fill();
  ctx.strokeStyle = baseStroke;
  ctx.lineWidth = Math.max(2, size * 0.004);
  ctx.stroke();

  // Plaque plate
  const plaqueW = baseW * 0.78;
  const plaqueH = baseH * 0.56;
  const plaqueX = cx - plaqueW / 2;
  const plaqueY = baseTopY + (baseH - plaqueH) / 2;
  ctx.fillStyle = PALETTE.ivory;
  drawRoundedRect(ctx, plaqueX, plaqueY, plaqueW, plaqueH, size * 0.012);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = Math.max(1.5, size * 0.0025);
  ctx.stroke();

  const plaqueLabel = config.plaqueText.trim() || "Winter Wonder 2026";
  ctx.fillStyle = PALETTE.greenDeep;
  ctx.font = `600 ${Math.round(size * 0.028)}px "Instrument Serif", Georgia, serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(plaqueLabel, cx, plaqueY + plaqueH / 2, plaqueW * 0.88);

  // Subtle colophon
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `500 ${Math.round(size * 0.016)}px "IBM Plex Mono", monospace`;
  ctx.fillText("WINTER WONDER 2026 · SNOW GLOBE STUDIO", cx, size * 0.925);

  return true;
}

export async function exportSnowGlobePng(
  config: SnowGlobeConfig,
  options: SnowGlobeRenderOptions = {}
): Promise<SnowGlobeExportResult> {
  if (typeof document === "undefined") {
    return { ok: false, reason: "Document unavailable" };
  }

  try {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
  } catch {
    // Proceed even if font readiness rejects
  }

  try {
    const canvas = document.createElement("canvas");
    const rendered = renderSnowGlobeToCanvas(canvas, config, options);
    if (!rendered) {
      return { ok: false, reason: "Canvas 2D context unavailable" };
    }

    if (typeof canvas.toBlob === "function") {
      const blob = await new Promise<Blob | null>((resolve) => {
        try {
          canvas.toBlob((result) => resolve(result), "image/png");
        } catch {
          resolve(null);
        }
      });
      if (blob) {
        return { ok: true, blob };
      }
    }

    if (typeof canvas.toDataURL === "function") {
      const dataUrl = canvas.toDataURL("image/png");
      if (dataUrl && dataUrl.startsWith("data:image/png")) {
        return { ok: true, dataUrl };
      }
    }

    return { ok: false, reason: "PNG encoding unavailable on this browser" };
  } catch {
    return { ok: false, reason: "Could not encode PNG image" };
  }
}
