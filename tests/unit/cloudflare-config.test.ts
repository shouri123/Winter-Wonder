import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import cloudflareConfig from "../../cloudflare.config";
import nextConfig from "../../next.config";

describe("Cloudflare Workers configuration (structural)", () => {
  it("exports valid worker config with current compatibilityDate, observability, and required bindings", () => {
    const worker = (cloudflareConfig as {
      worker?: {
        name?: string;
        entrypoint?: string;
        compatibilityDate?: string;
        workersDev?: boolean;
        domains?: Array<string | { hostname?: string }>;
        observability?: {
          enabled?: boolean;
          traces?: { enabled?: boolean };
        };
        assets?: {
          runWorkerFirst?: string[];
        };
        env?: Record<string, unknown>;
      };
    }).worker;

    expect(worker).toBeDefined();
    expect(worker?.name).toBe("winter-wonder");
    expect(worker?.entrypoint).toBe("vinext/server/fetch-handler");
    expect(worker?.compatibilityDate).toBeDefined();
    expect(worker!.compatibilityDate! >= "2026-12-22").toBe(true);
    expect(worker?.workersDev).toBe(true);
    expect(worker?.domains).toContain("winterwonder.com");
    expect(worker?.domains).toContain("www.winterwonder.com");

    expect(worker?.observability?.enabled).toBe(true);
    expect(worker?.observability?.traces?.enabled).toBe(true);

    expect(worker?.assets?.runWorkerFirst).toContain("/*");
    expect(worker?.assets?.runWorkerFirst).toContain("!/images/*");
    expect(worker?.assets?.runWorkerFirst).toContain("!/assets/*");
    expect(worker?.assets?.runWorkerFirst).toContain("!/audio/*");
    expect(worker?.assets?.runWorkerFirst).toContain("!/video/*");
    expect(worker?.env).toBeDefined();
    expect("ASSETS" in (worker?.env ?? {})).toBe(true);
    expect("IMAGES" in (worker?.env ?? {})).toBe(true);
  });

  it("migrates Vercel security and immutable asset cache headers into next.config.ts and public/_headers", async () => {
    expect(typeof nextConfig.headers).toBe("function");
    const headerRules = await nextConfig.headers!();
    const sources = headerRules.map((rule) => rule.source);

    expect(sources).toContain("/(.*)");
    expect(sources).toContain("/images/(.*)");
    expect(sources).toContain("/assets/(.*)");
    expect(sources).toContain("/audio/(.*)");
    expect(sources).toContain("/video/(.*)");

    const globalRule = headerRules.find((r) => r.source === "/(.*)");
    const keys = globalRule?.headers.map((h) => h.key) ?? [];
    expect(keys).toContain("X-Content-Type-Options");
    expect(keys).toContain("X-Frame-Options");
    expect(keys).toContain("Referrer-Policy");

    const cfHeadersPath = path.resolve(process.cwd(), "public/_headers");
    expect(fs.existsSync(cfHeadersPath)).toBe(true);
    const cfHeaders = fs.readFileSync(cfHeadersPath, "utf-8");
    expect(cfHeaders).toContain("X-Content-Type-Options: nosniff");
    expect(cfHeaders).toContain("Cache-Control: public, max-age=31536000, immutable");
  });
});
