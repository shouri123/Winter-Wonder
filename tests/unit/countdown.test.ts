import { describe, expect, it } from "vitest";
import {
  createChristmas2026Target,
  getCountdownSnapshot,
} from "@/lib/countdown";

describe("countdown domain logic", () => {
  it("creates local midnight target for December 25, 2026", () => {
    const target = createChristmas2026Target();
    expect(target.getFullYear()).toBe(2026);
    expect(target.getMonth()).toBe(11);
    expect(target.getDate()).toBe(25);
    expect(target.getHours()).toBe(0);
    expect(target.getMinutes()).toBe(0);
    expect(target.getSeconds()).toBe(0);
  });

  it("computes days, hours, minutes, and seconds 10 days before target", () => {
    const now = new Date(2026, 11, 15, 12, 30, 15);
    const target = createChristmas2026Target();
    const snapshot = getCountdownSnapshot(now, target);

    expect(snapshot.status).toBe("counting");
    expect(snapshot.days).toBe(9);
    expect(snapshot.hours).toBe(11);
    expect(snapshot.minutes).toBe(29);
    expect(snapshot.seconds).toBe(45);
  });

  it("computes 1 second remaining before midnight", () => {
    const now = new Date(2026, 11, 24, 23, 59, 59);
    const snapshot = getCountdownSnapshot(now, createChristmas2026Target());

    expect(snapshot.status).toBe("counting");
    expect(snapshot.days).toBe(0);
    expect(snapshot.hours).toBe(0);
    expect(snapshot.minutes).toBe(0);
    expect(snapshot.seconds).toBe(1);
  });

  it("switches to celebrating state at exact target midnight", () => {
    const now = new Date(2026, 11, 25, 0, 0, 0);
    const snapshot = getCountdownSnapshot(now, createChristmas2026Target());

    expect(snapshot.status).toBe("celebrating");
    expect(snapshot.days).toBe(0);
    expect(snapshot.hours).toBe(0);
    expect(snapshot.minutes).toBe(0);
    expect(snapshot.seconds).toBe(0);
    expect(snapshot.celebrationMessage).toContain("Merry Christmas 2026");
  });

  it("remains in celebrating state after December 25, 2026 instead of freezing silently", () => {
    const now = new Date(2026, 11, 28, 9, 0, 0);
    const snapshot = getCountdownSnapshot(now, createChristmas2026Target());

    expect(snapshot.status).toBe("celebrating");
    expect(snapshot.celebrationMessage).toContain("Winter Wonder 2026");
  });

  it("returns invalid fallback when given an invalid target date", () => {
    const snapshot = getCountdownSnapshot(
      new Date(2026, 11, 15),
      new Date("invalid-date")
    );

    expect(snapshot.status).toBe("invalid");
    expect(snapshot.days).toBe(0);
    expect(snapshot.targetLabel).toBe("December 25, 2026");
  });
});
