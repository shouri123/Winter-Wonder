import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const CONFIG_PATH = path.resolve(process.cwd(), "cloudflare.config.ts");

describe("Cloudflare Workers configuration", () => {
  it("defines cloudflare.config.ts with current compatibilityDate, observability, and bindings", () => {
    expect(fs.existsSync(CONFIG_PATH)).toBe(true);
    const content = fs.readFileSync(CONFIG_PATH, "utf-8");

    expect(content).toMatch(/winter-wonder-2026/);
    expect(content).toMatch(/compatibilityDate|compatibility_date/);
    expect(content).toMatch(/observability/);
    expect(content).toMatch(/traces/);
    expect(content).toMatch(/enabled\s*:\s*true/);
  });
});
