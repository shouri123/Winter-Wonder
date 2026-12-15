import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

const REQUIRED_IMAGES: Array<{ relPath: string; maxBytes: number }> = [
  { relPath: "images/hero/hero-snowglobe-scene.webp", maxBytes: 300 * 1024 },
  { relPath: "images/hero/north-pole-hero.webp", maxBytes: 450 * 1024 },
  { relPath: "images/hero/north-pole-hero-mobile.webp", maxBytes: 300 * 1024 },
  { relPath: "images/pillars/cottage.webp", maxBytes: 250 * 1024 },
  { relPath: "images/pillars/gifts.webp", maxBytes: 250 * 1024 },
  { relPath: "images/pillars/snowglobe.webp", maxBytes: 250 * 1024 },
  { relPath: "images/bento/countdown-horizon.webp", maxBytes: 250 * 1024 },
  { relPath: "images/gallery/lantern-clearing.webp", maxBytes: 250 * 1024 },
  { relPath: "images/gallery/hearth-study.webp", maxBytes: 250 * 1024 },
  { relPath: "images/gallery/frozen-lake.webp", maxBytes: 250 * 1024 },
  { relPath: "images/gallery/winter-outpost.webp", maxBytes: 250 * 1024 },
  { relPath: "images/recipes/gingerbread-latte.webp", maxBytes: 250 * 1024 },
  { relPath: "images/recipes/snowy-macarons.webp", maxBytes: 250 * 1024 },
  { relPath: "images/characters/dasher.webp", maxBytes: 250 * 1024 },
  { relPath: "images/characters/dancer.webp", maxBytes: 250 * 1024 },
  { relPath: "images/characters/prancer.webp", maxBytes: 250 * 1024 },
  { relPath: "images/characters/rudolph.webp", maxBytes: 250 * 1024 },
  { relPath: "images/characters/santa.webp", maxBytes: 250 * 1024 },
  { relPath: "images/wonderland/hero-snowglobe.webp", maxBytes: 250 * 1024 },
  { relPath: "images/wonderland/village-panorama.webp", maxBytes: 250 * 1024 },
  { relPath: "images/wonderland/wishlist-santa.webp", maxBytes: 250 * 1024 },
  { relPath: "images/wonderland/good-deeds-tree.webp", maxBytes: 250 * 1024 },
  { relPath: "images/wonderland/letters-stationery.webp", maxBytes: 250 * 1024 },
  { relPath: "images/wonderland/track-globe.webp", maxBytes: 250 * 1024 },
];

describe("public assets budget and existence", () => {
  it.each(REQUIRED_IMAGES)(
    "contains $relPath within $maxBytes bytes",
    ({ relPath, maxBytes }) => {
      const fullPath = path.join(PUBLIC_DIR, relPath);
      expect(fs.existsSync(fullPath)).toBe(true);
      const stats = fs.statSync(fullPath);
      expect(stats.size).toBeGreaterThan(0);
      expect(stats.size).toBeLessThanOrEqual(maxBytes);
    }
  );

  it("contains renamed seasonal audio track", () => {
    const audioPath = path.join(PUBLIC_DIR, "audio/jingle-bells.mp3");
    expect(fs.existsSync(audioPath)).toBe(true);
    expect(fs.statSync(audioPath).size).toBeGreaterThan(0);
  });

  it("contains hero intro video", () => {
    const videoPath = path.join(PUBLIC_DIR, "video/hero-snowglobe.mp4");
    expect(fs.existsSync(videoPath)).toBe(true);
    expect(fs.statSync(videoPath).size).toBeGreaterThan(0);
  });
});
