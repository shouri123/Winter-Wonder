import { describe, expect, it } from "vitest";
import {
  DEFAULT_DEEDS_COUNT,
  MAX_DEEDS_GOAL,
  getDeedFeedback,
  getDeedProgressPercent,
  incrementDeeds,
} from "@/lib/deeds";

describe("good deeds tracker domain logic", () => {
  it("starts at default count and caps at MAX_DEEDS_GOAL", () => {
    expect(DEFAULT_DEEDS_COUNT).toBe(0);
    expect(MAX_DEEDS_GOAL).toBe(25);
    expect(incrementDeeds(0)).toBe(1);
    expect(incrementDeeds(12)).toBe(13);
    expect(incrementDeeds(25)).toBe(25);
    expect(incrementDeeds(-4)).toBe(1);
  });

  it("computes bounded percentage and honest spire feedback", () => {
    expect(getDeedProgressPercent(0)).toBe(0);
    expect(getDeedProgressPercent(12)).toBe(48);
    expect(getDeedProgressPercent(25)).toBe(100);
    expect(getDeedFeedback(0)).toContain("25 more");
    expect(getDeedFeedback(12)).toContain("13 more");
    expect(getDeedFeedback(25)).toContain("glowing");
  });
});
