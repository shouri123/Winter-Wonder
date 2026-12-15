import { describe, expect, it } from "vitest";
import {
  CARD_MAX_LENGTHS,
  sanitizeCardDraft,
  wrapCanvasText,
} from "@/features/card-studio/cardRenderer";

describe("cardRenderer sanitization and text wrapping", () => {
  it("clamps recipient, message, and signature to safe maximum lengths", () => {
    const longText = "A".repeat(300);
    const result = sanitizeCardDraft({
      recipient: longText,
      message: longText,
      signature: longText,
    });

    expect(result.recipient.length).toBe(CARD_MAX_LENGTHS.recipient);
    expect(result.message.length).toBe(CARD_MAX_LENGTHS.message);
    expect(result.signature.length).toBe(CARD_MAX_LENGTHS.signature);
  });

  it("strips control characters while preserving printable punctuation and emojis", () => {
    const result = sanitizeCardDraft({
      recipient: "Clara\u0000 <North>",
      message: "Warm winter wishes ❄️\nAcross the valley.",
      signature: "— Elio",
    });

    expect(result.recipient).toBe("Clara <North>");
    expect(result.message).toContain("❄️");
    expect(result.message).toContain("\n");
    expect(result.signature).toBe("— Elio");
  });

  it("wraps long unbroken words and multi-line strings to fit maxWidth", () => {
    const mockCtx = {
      measureText: (str: string) => ({ width: str.length * 10 }),
    } as unknown as CanvasRenderingContext2D;

    const lines = wrapCanvasText(
      mockCtx,
      "Supercalifragilisticexpialidocious winter greetings\nSecond line",
      150
    );

    expect(lines.length).toBeGreaterThanOrEqual(4);
    for (const line of lines) {
      expect(line.length * 10).toBeLessThanOrEqual(150);
    }
  });
});
