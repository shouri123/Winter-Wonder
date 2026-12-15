import {
  DEFAULT_CARD_DRAFT,
  type CardDraft,
  type CardLayoutId,
  type CardTemplate,
} from "@/features/card-studio/cardTemplates";

export const CARD_MAX_LENGTHS = {
  recipient: 40,
  message: 220,
  signature: 40,
} as const;

export const CARD_EXPORT_DIMENSIONS = {
  width: 1200,
  height: 1500,
} as const;

function cleanText(raw: unknown, maxLength: number, allowNewlines: boolean): string {
  if (typeof raw !== "string") return "";
  const pattern = allowNewlines
    ? /[\u0000-\u0009\u000B-\u001F\u007F]/g
    : /[\u0000-\u001F\u007F]/g;
  return raw.replace(pattern, "").slice(0, maxLength);
}

export function sanitizeCardDraft(input: Partial<CardDraft>): CardDraft {
  return {
    templateId: input.templateId ?? DEFAULT_CARD_DRAFT.templateId,
    layoutId: input.layoutId ?? DEFAULT_CARD_DRAFT.layoutId,
    recipient: cleanText(input.recipient, CARD_MAX_LENGTHS.recipient, false),
    message: cleanText(input.message, CARD_MAX_LENGTHS.message, true),
    signature: cleanText(input.signature, CARD_MAX_LENGTHS.signature, false),
  };
}

function breakLongWord(
  ctx: CanvasRenderingContext2D,
  word: string,
  maxWidth: number
): string[] {
  const chunks: string[] = [];
  let current = "";
  for (const char of Array.from(word)) {
    const candidate = current + char;
    if (ctx.measureText(candidate).width > maxWidth && current.length > 0) {
      chunks.push(current);
      current = char;
    } else {
      current = candidate;
    }
  }
  if (current.length > 0) {
    chunks.push(current);
  }
  return chunks;
}

export function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split(/\r?\n/);
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push("");
      continue;
    }

    const words = trimmed.split(/\s+/);
    let currentLine = "";

    for (const word of words) {
      if (ctx.measureText(word).width > maxWidth) {
        if (currentLine) {
          lines.push(currentLine);
          currentLine = "";
        }
        const splitChunks = breakLongWord(ctx, word, maxWidth);
        lines.push(...splitChunks.slice(0, -1));
        currentLine = splitChunks[splitChunks.length - 1] ?? "";
        continue;
      }

      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        currentLine = candidate;
      } else {
        if (currentLine) lines.push(currentLine);
        currentLine = word;
      }
    }

    if (currentLine) {
      lines.push(currentLine);
    }
  }

  return lines;
}

export function renderCardToCanvas(
  canvas: HTMLCanvasElement,
  rawDraft: CardDraft,
  template: CardTemplate,
  layoutId: CardLayoutId
): void {
  const draft = sanitizeCardDraft(rawDraft);
  const { width, height } = CARD_EXPORT_DIMENSIONS;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context unavailable");
  }

  // Outer card background
  ctx.fillStyle = template.bgHex;
  ctx.fillRect(0, 0, width, height);

  // Inner stationery panel
  const pad = 72;
  ctx.fillStyle = template.panelHex;
  ctx.fillRect(pad, pad, width - pad * 2, height - pad * 2);

  // Outer & inner hairline frames
  ctx.strokeStyle = template.borderHex;
  ctx.lineWidth = 2;
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);
  ctx.strokeRect(pad + 18, pad + 18, width - (pad + 18) * 2, height - (pad + 18) * 2);

  // Subtle corner starlight motif
  const drawStarMotif = (cx: number, cy: number, r: number) => {
    ctx.save();
    ctx.strokeStyle = template.accentHex;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - r, cy);
    ctx.lineTo(cx + r, cy);
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx, cy + r);
    ctx.stroke();
    ctx.restore();
  };

  const isEditorial = layoutId === "editorial";
  const contentX = isEditorial ? 164 : width / 2;
  const maxTextWidth = isEditorial ? width - 300 : width - 320;
  ctx.textAlign = isEditorial ? "left" : "center";

  // Top mark & coordinate label
  if (isEditorial) {
    ctx.strokeStyle = template.accentHex;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(132, 160);
    ctx.lineTo(132, height - 160);
    ctx.stroke();
    drawStarMotif(width - 140, 170, 14);
  } else {
    drawStarMotif(width / 2, 195, 16);
  }

  ctx.fillStyle = template.mutedHex;
  ctx.font = '500 22px "IBM Plex Mono", monospace';
  ctx.fillText("WINTER WONDER 2026 · 68.42° N", contentX, 260);

  // Recipient heading
  ctx.fillStyle = template.accentHex;
  ctx.font = '400 62px "Instrument Serif", Georgia, serif';
  const recipientText = draft.recipient.trim() || "Dear Friend,";
  const recipientLines = wrapCanvasText(ctx, recipientText, maxTextWidth).slice(0, 2);
  let y = 390;
  for (const line of recipientLines) {
    ctx.fillText(line, contentX, y);
    y += 74;
  }

  // Divider rule
  ctx.strokeStyle = template.borderHex;
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (isEditorial) {
    ctx.moveTo(contentX, y + 16);
    ctx.lineTo(contentX + 180, y + 16);
  } else {
    ctx.moveTo(width / 2 - 90, y + 16);
    ctx.lineTo(width / 2 + 90, y + 16);
  }
  ctx.stroke();

  // Message body
  ctx.fillStyle = template.textHex;
  ctx.font = '400 40px "DM Sans", sans-serif';
  const messageText =
    draft.message.trim() ||
    "Wishing you quiet snowfall and warm hearthlight this winter.";
  const msgLines = wrapCanvasText(ctx, messageText, maxTextWidth).slice(0, 9);
  y += 105;
  for (const line of msgLines) {
    ctx.fillText(line, contentX, y);
    y += 60;
  }

  // Signature
  ctx.fillStyle = template.accentHex;
  ctx.font = 'italic 400 48px "Instrument Serif", Georgia, serif';
  const sigText = draft.signature.trim() || "Warmly, Winter Wonder";
  const sigLines = wrapCanvasText(ctx, sigText, maxTextWidth).slice(0, 2);
  let sigY = height - 290;
  for (const line of sigLines) {
    ctx.fillText(line, contentX, sigY);
    sigY += 56;
  }

  // Colophon
  ctx.fillStyle = template.mutedHex;
  ctx.font = '400 19px "IBM Plex Mono", monospace';
  ctx.fillText("THE WINTER ATLAS · PRINT EDITION", contentX, height - 135);
}

export async function exportCardPng(
  draft: CardDraft,
  template: CardTemplate,
  layoutId: CardLayoutId
): Promise<Blob> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const canvas = document.createElement("canvas");
  renderCardToCanvas(canvas, draft, template, layoutId);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("Could not encode PNG image."));
      }
    }, "image/png");
  });
}
