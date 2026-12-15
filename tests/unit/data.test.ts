import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { SEASONAL_EVENTS } from "@/data/events";
import { GALLERY_ITEMS } from "@/data/gallery";
import { FIELD_STORIES } from "@/data/stories";
import { RECIPES } from "@/data/recipes";
import { REINDEER_CREW } from "@/data/reindeer";
import { EXPERIENCES } from "@/data/experiences";
import { HOLIDAY_PICKS } from "@/data/picks";
import { TRADITIONS } from "@/data/traditions";
import { INITIAL_MEMORIES } from "@/data/memories";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

describe("typed content data integrity", () => {
  it("includes explicit 2026 dates and timezones for all seasonal events", () => {
    expect(SEASONAL_EVENTS.length).toBeGreaterThanOrEqual(3);
    for (const event of SEASONAL_EVENTS) {
      expect(event.startsAt).toMatch(/^2026-12-\d{2}T/);
      expect(event.dateLabel).toContain("2026");
      expect(event.timezoneLabel.length).toBeGreaterThan(0);
    }
  });

  it("points all gallery, story, recipe, and reindeer image paths to existing local public files", () => {
    const paths = [
      ...GALLERY_ITEMS.map((g) => g.src),
      ...RECIPES.map((r) => r.image),
      ...REINDEER_CREW.map((c) => c.image),
      ...FIELD_STORIES.filter((s) => s.image).map((s) => s.image as string),
    ];

    for (const rel of paths) {
      expect(rel.startsWith("/images/")).toBe(true);
      const diskPath = path.join(PUBLIC_DIR, rel.replace(/^\//, ""));
      expect(fs.existsSync(diskPath)).toBe(true);
    }
  });

  it("contains rich traditions, initial memories, and zero placeholder copy", () => {
    expect(TRADITIONS.length).toBeGreaterThanOrEqual(6);
    expect(INITIAL_MEMORIES.length).toBeGreaterThanOrEqual(3);

    const textEntries = [
      ...GALLERY_ITEMS.map((g) => `${g.title} ${g.alt} ${g.caption}`),
      ...FIELD_STORIES.map((s) => `${s.title} ${s.excerpt} ${s.body.join(" ")}`),
      ...EXPERIENCES.map((e) => `${e.title} ${e.description}`),
      ...HOLIDAY_PICKS.map((p) => `${p.title} ${p.description}`),
      ...TRADITIONS.map((t) => `${t.title} ${t.body} ${t.fact}`),
      ...INITIAL_MEMORIES.map((m) => `${m.name} ${m.city} ${m.story}`),
    ];

    for (const entry of textEntries) {
      expect(entry.trim().length).toBeGreaterThan(10);
      expect(entry.toLowerCase()).not.toContain("lorem");
      expect(entry.toLowerCase()).not.toContain("tbd");
    }
  });
});
