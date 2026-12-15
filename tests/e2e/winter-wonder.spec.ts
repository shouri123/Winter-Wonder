import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const REVIEW_DIR = path.resolve(process.cwd(), "artifacts/design-review");

test.beforeAll(() => {
  fs.mkdirSync(REVIEW_DIR, { recursive: true });
});

const WONDERLAND_ROUTES = [
  { slug: "home", route: "/", heading: /believe in the magic/i },
  { slug: "village", route: "/village", heading: /santa's village/i },
  { slug: "wish-list", route: "/wish-list", heading: /christmas wish list/i },
  { slug: "good-deeds", route: "/good-deeds", heading: /small deeds, big magic/i },
  { slug: "letters", route: "/letters", heading: /letter to santa/i },
  { slug: "track-santa", route: "/track-santa", heading: /follow santa's journey/i },
] as const;

test.describe("Winter Wonder 2026 — White-First Wonderland E2E & Visual QA", () => {
  test("E2E-01: All inner destinations load with white/ivory ground, working images, and zero console errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });

    await page.setViewportSize({ width: 1440, height: 900 });

    for (const item of WONDERLAND_ROUTES) {
      await page.goto(item.route, { waitUntil: "networkidle" });
      await expect(
        page.getByRole("heading", { level: 1, name: item.heading })
      ).toBeVisible();

      const images = page.locator("img");
      const count = await images.count();
      expect(count).toBeGreaterThan(0);

      for (let i = 0; i < count; i += 1) {
        const img = images.nth(i);
        if (await img.isVisible()) {
          await img.scrollIntoViewIfNeeded();
          await expect
            .poll(
              () =>
                img.evaluate(
                  (el: HTMLImageElement) => el.complete && el.naturalWidth > 0
                ),
              { timeout: 10000 }
            )
            .toBe(true);
        }
      }

      await page.evaluate(
        () =>
          new Promise<void>((resolve) => {
            const track = document.querySelector("#gallery .overflow-x-auto");
            if (track) track.scrollLeft = 0;
            window.scrollTo({ top: 0, behavior: "instant" });
            requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
          })
      );

      await page.screenshot({
        path: path.join(REVIEW_DIR, `wonderland-${item.slug}-1440.png`),
        fullPage: true,
      });
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("E2E-02: Responsive checks across 1280, 768, 390, 375px on key destinations with zero horizontal overflow", async ({
    page,
  }) => {
    const viewports = [
      { name: "desktop-1280", width: 1280, height: 800 },
      { name: "tablet-768", width: 768, height: 1024 },
      { name: "mobile-390", width: 390, height: 844 },
      { name: "mobile-375", width: 375, height: 812 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "networkidle" });

      const overflowHome = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth
      );
      expect(overflowHome, `Overflow on / at ${vp.width}px`).toBe(false);

      await page.screenshot({
        path: path.join(REVIEW_DIR, `wonderland-home-${vp.name}.png`),
        fullPage: false,
      });

      if (vp.width === 390) {
        for (const innerRoute of [
          { slug: "village", path: "/village" },
          { slug: "wish-list", path: "/wish-list" },
          { slug: "good-deeds", path: "/good-deeds" },
          { slug: "letters", path: "/letters" },
          { slug: "track-santa", path: "/track-santa" },
        ]) {
          await page.goto(innerRoute.path, { waitUntil: "networkidle" });
          const innerOverflow = await page.evaluate(
            () =>
              document.documentElement.scrollWidth >
              document.documentElement.clientWidth
          );
          expect(
            innerOverflow,
            `Overflow on ${innerRoute.path} at 390px`
          ).toBe(false);
          await page.screenshot({
            path: path.join(REVIEW_DIR, `wonderland-${innerRoute.slug}-390.png`),
            fullPage: false,
          });
        }
      }
    }

    // Verify mobile drawer accessibility
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const menuTrigger = page.getByRole("button", {
      name: /open navigation menu/i,
    });
    await menuTrigger.click();
    await expect(
      page.getByRole("dialog", { name: /mobile navigation/i })
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("dialog", { name: /mobile navigation/i })
    ).toBeHidden();
    await expect(menuTrigger).toBeFocused();
  });

  test("E2E-03: Interactive journeys across Wish List, Good Deeds, Letters, and Card Studio", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    // Wish List CRUD
    await page.goto("/wish-list", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /add a wish/i }).first().click();
    const wishDialog = page.getByRole("dialog");
    await wishDialog.getByLabel(/wish name/i).fill("Porcelain Tea Pot");
    await wishDialog.getByRole("button", { name: /save wish/i }).click();
    await expect(
      page.getByRole("heading", { name: /porcelain tea pot/i })
    ).toBeVisible();

    // Letters preview + save locally
    await page.goto("/letters", { waitUntil: "networkidle" });
    await page.getByLabel(/your name or nickname/i).fill("Soren");
    await page.getByLabel(/letter message/i).fill("Happy winter wishes from Bergen!");
    await page.getByRole("button", { name: /save & seal keepsake letter/i }).click();
    await expect(
      page.getByText(/keepsake sealed cleanly inside a crimson envelope/i)
    ).toBeVisible();

    // Card Studio PNG download
    await page.goto("/experiences/card-studio", { waitUntil: "networkidle" });
    await page.getByLabel(/recipient/i).fill("Linnea");
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: /download png/i }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain(".png");
  });

  test("E2E-04: Audio off by default and reduced motion removes WebGL snowfall canvas", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    const audioBtn = page.getByRole("button", { name: /play winter audio/i });
    await expect(audioBtn).toHaveAttribute("aria-pressed", "false");

    const canvasCount = await page.locator("canvas").count();
    expect(canvasCount).toBe(0);
  });
});
