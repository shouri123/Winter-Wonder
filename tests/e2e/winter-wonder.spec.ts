import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const REVIEW_DIR = path.resolve(process.cwd(), "artifacts/design-review");

test.beforeAll(() => {
  fs.mkdirSync(REVIEW_DIR, { recursive: true });
});

const WONDERLAND_ROUTES = [
  { slug: "home", route: "/", heading: /believe in the magic/i, hasImg: true },
  { slug: "village", route: "/village", heading: /santa's village/i, hasImg: true },
  { slug: "arcade", route: "/arcade", heading: /christmas games arcade/i, hasImg: true },
  { slug: "history", route: "/history", heading: /interactive christmas history/i, hasImg: true },
  {
    slug: "around-the-world",
    route: "/around-the-world",
    heading: /christmas around the world/i,
    hasImg: true,
  },
  { slug: "create", route: "/create", heading: /winter create studio/i, hasImg: true },
  { slug: "journey", route: "/journey", heading: /my christmas journey/i, hasImg: true },
  {
    slug: "snow-globe",
    route: "/experiences/snow-globe",
    heading: /observatory snow globe studio/i,
    hasImg: false,
  },
  { slug: "wish-list", route: "/wish-list", heading: /christmas wish list/i, hasImg: true },
  { slug: "good-deeds", route: "/good-deeds", heading: /small deeds, big magic/i, hasImg: true },
  { slug: "letters", route: "/letters", heading: /letter to santa/i, hasImg: true },
  { slug: "track-santa", route: "/track-santa", heading: /follow santa's journey/i, hasImg: true },
  { slug: "about", route: "/about", heading: /warm winter nights/i, hasImg: true },
  { slug: "experiences", route: "/experiences", heading: /winter wonder stations/i, hasImg: false },
  { slug: "card-studio", route: "/experiences/card-studio", heading: /christmas card studio/i, hasImg: false },
] as const;

const RESPONSIVE_ROUTES = [
  { slug: "home", path: "/", captureTablet: true, captureMobile: true },
  { slug: "village", path: "/village", captureTablet: true, captureMobile: true },
  { slug: "arcade", path: "/arcade", captureTablet: true, captureMobile: true },
  { slug: "history", path: "/history", captureTablet: true, captureMobile: true },
  {
    slug: "around-the-world",
    path: "/around-the-world",
    captureTablet: true,
    captureMobile: true,
  },
  { slug: "create", path: "/create", captureTablet: true, captureMobile: true },
  { slug: "journey", path: "/journey", captureTablet: true, captureMobile: true },
  { slug: "wish-list", path: "/wish-list", captureTablet: false, captureMobile: true },
  { slug: "good-deeds", path: "/good-deeds", captureTablet: false, captureMobile: true },
  { slug: "letters", path: "/letters", captureTablet: false, captureMobile: true },
  { slug: "track-santa", path: "/track-santa", captureTablet: false, captureMobile: true },
  { slug: "about", path: "/about", captureTablet: false, captureMobile: true },
  { slug: "experiences", path: "/experiences", captureTablet: false, captureMobile: true },
  { slug: "card-studio", path: "/experiences/card-studio", captureTablet: false, captureMobile: true },
] as const;

const EXPECTED_FEATURED_HREFS = [
  "/village",
  "/letters",
  "/good-deeds",
] as const;

const EXPECTED_MAGIC_STRIP_HREFS = [
  "/track-santa",
  "#stats-banner",
  "/arcade",
  "/experiences/card-studio",
] as const;

test.describe("Winter Wonder 2026 — White-First Wonderland E2E & Visual QA", () => {
  test("E2E-01: All Wonderland destinations load at 1440x900 with working media, homepage links, and zero console errors", async ({
    page,
  }) => {
    test.setTimeout(120_000);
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
      await page.goto(item.route, { waitUntil: "load" });
      await expect(
        page.getByRole("heading", { level: 1, name: item.heading })
      ).toBeVisible();

      if (item.route === "/") {
        const featured = page.locator("#featured-cards");
        for (const href of EXPECTED_FEATURED_HREFS) {
          const link = featured.locator(`a[href="${href}"]`).first();
          await expect(link).toBeVisible();
          const box = await link.boundingBox();
          expect(box).not.toBeNull();
          expect(box!.width).toBeGreaterThanOrEqual(44);
          expect(box!.height).toBeGreaterThanOrEqual(44);
        }

        const magicStrip = page.locator("#magic-strip");
        for (const href of EXPECTED_MAGIC_STRIP_HREFS) {
          const link = magicStrip.locator(`a[href="${href}"]`).first();
          await expect(link).toBeVisible();
          const box = await link.boundingBox();
          expect(box).not.toBeNull();
          expect(box!.width).toBeGreaterThanOrEqual(44);
          expect(box!.height).toBeGreaterThanOrEqual(44);
        }

        await expect(page.locator("#split-features")).toBeVisible();
        await expect(page.locator("#stats-banner")).toBeVisible();
        await expect(page.locator("#arcade")).toHaveCount(0);
        await expect(page.locator("#almanac")).toHaveCount(0);
        await expect(page.locator("#memories")).toHaveCount(0);
      }

      const images = page.locator("img");
      const count = await images.count();
      if (item.hasImg) {
        expect(count, `Expected at least one image on ${item.route}`).toBeGreaterThan(0);
      } else if (item.route === "/experiences/snow-globe") {
        await expect(page.locator("canvas").first()).toBeVisible();
      }

      for (let i = 0; i < count; i += 1) {
        const img = images.nth(i);
        if (await img.isVisible()) {
          await img.evaluate((el) =>
            el.scrollIntoView({ behavior: "instant", block: "center" })
          );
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

  test("E2E-02: Responsive checks across 1280, 768, 390, and 375px on key destinations with zero horizontal overflow", async ({
    page,
  }) => {
    test.setTimeout(360_000);
    const viewports = [
      { name: "desktop-1280", width: 1280, height: 800 },
      { name: "tablet-768", width: 768, height: 1024 },
      { name: "mobile-390", width: 390, height: 844 },
      { name: "mobile-375", width: 375, height: 812 },
    ] as const;

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });

      for (const routeItem of RESPONSIVE_ROUTES) {
        await page.goto(routeItem.path, { waitUntil: "load" });

        const hasOverflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth
        );
        expect(
          hasOverflow,
          `Overflow on ${routeItem.path} at ${vp.width}px`
        ).toBe(false);

        if (
          vp.width === 1280 &&
          (routeItem.slug === "home" ||
            routeItem.slug === "village" ||
            routeItem.slug === "good-deeds" ||
            routeItem.slug === "track-santa" ||
            routeItem.slug === "wish-list")
        ) {
          await page.screenshot({
            path: path.join(REVIEW_DIR, `wonderland-${routeItem.slug}-${vp.name}.png`),
            fullPage: false,
          });
        } else if (
          (vp.width === 768 && routeItem.captureTablet) ||
          (vp.width === 390 && routeItem.captureMobile)
        ) {
          const images = page.locator("img");
          const count = await images.count();
          for (let i = 0; i < count; i += 1) {
            const img = images.nth(i);
            if (await img.isVisible()) {
              await img.evaluate((el) =>
                el.scrollIntoView({ behavior: "instant", block: "center" })
              );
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
                window.scrollTo({ top: 0, behavior: "instant" });
                requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
              })
          );
          await page.screenshot({
            path: path.join(
              REVIEW_DIR,
              `wonderland-${routeItem.slug}-${vp.width}.png`
            ),
            fullPage: true,
          });
        }
      }
    }

    // Verify mobile drawer accessibility
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });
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

  test("E2E-03: Interactive journeys across Wish List, Letters, Card Studio, Village -> Journey XP, Arcade, Around the World, History, and Snow Globe", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 1280, height: 800 });

    // 1. Wish List CRUD
    await page.goto("/wish-list", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /add a wish/i }).first().click();
    const wishDialog = page.getByRole("dialog");
    await wishDialog.getByLabel(/wish name/i).fill("Porcelain Tea Pot");
    await wishDialog.getByRole("button", { name: /save wish/i }).click();
    await expect(
      page.getByRole("heading", { name: /porcelain tea pot/i })
    ).toBeVisible();

    // 2. Letters preview + save locally
    await page.goto("/letters", { waitUntil: "networkidle" });
    await page.getByLabel(/your name or nickname/i).fill("Soren");
    await page.getByLabel(/letter message/i).fill("Happy winter wishes from Bergen!");
    await page.getByRole("button", { name: /save & seal keepsake letter/i }).click();
    await expect(
      page.getByText(/keepsake sealed cleanly inside a crimson envelope/i)
    ).toBeVisible();

    // 3. Card Studio PNG download
    await page.goto("/experiences/card-studio", { waitUntil: "networkidle" });
    await page.getByLabel(/recipient/i).fill("Linnea");
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: /download png/i }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain(".png");

    // 4. Village hidden present -> Journey XP
    await page.goto("/village", { waitUntil: "networkidle" });
    await expect(page.getByText(/0 \/ 5 hidden presents found/i)).toBeVisible();
    await page.getByRole("button", { name: /find hidden present/i }).first().click();
    await expect(page.getByText(/1 \/ 5 hidden presents found/i)).toBeVisible();

    await page.goto("/journey", { waitUntil: "load" });
    await expect(
      page.getByRole("heading", { level: 1, name: /my christmas journey/i })
    ).toBeVisible();
    await expect(page.getByText(/1 \/ 5/)).toBeVisible();
    await expect(page.getByText(/present 1 found/i)).toBeVisible();
    await expect(page.getByText(/\b110 XP\b/i).first()).toBeVisible();

    // 5. Arcade: Delivery Mission HUD, Santa's Mystery, and Christmas History Trivia
    await page.goto("/arcade", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /start mission/i }).click();
    await expect(page.getByTestId("delivery-timer")).toBeVisible();
    await expect(page.getByTestId("delivery-shields")).toHaveText("3");
    await expect(page.getByRole("button", { name: /drop present/i })).toBeVisible();
    await page.getByRole("button", { name: /move up/i }).click();
    await expect(page.getByTestId("delivery-altitude")).toHaveText(/high/i);
    await page.getByRole("button", { name: /finish run/i }).click();
    await expect(page.getByText(/delivery flight complete/i)).toBeVisible();

    // Santa's Mystery Chapter 1 -> Chapter 2
    await page.getByRole("button", { name: /santa's mystery/i }).click();
    await expect(
      page.getByRole("heading", { name: /chapter 1 — the missing brass key/i })
    ).toBeVisible();
    await page.getByRole("group", { name: /first notch/i }).getByRole("button", { name: "12" }).click();
    await page.getByRole("group", { name: /second notch/i }).getByRole("button", { name: "24" }).click();
    await page.getByRole("group", { name: /third notch/i }).getByRole("button", { name: "25" }).click();
    await page.getByRole("button", { name: /unlock brass lock/i }).click();
    await expect(
      page.getByRole("heading", { name: /chapter 2 — the reindeer flight cipher/i })
    ).toBeVisible();

    // Christmas History Trivia
    await page.getByRole("button", { name: /christmas history trivia/i }).click();
    await expect(page.getByText(/question 1 of 5/i)).toBeVisible();
    await page.getByRole("button", { name: /a visit from st\. nicholas/i }).click();
    await expect(page.getByText(/correct!/i)).toBeVisible();

    // 6. Around the World passport stamp
    await page.goto("/around-the-world", { waitUntil: "networkidle" });
    const worldMap = page.getByRole("region", { name: /interactive winter world atlas/i });
    await worldMap.getByRole("button", { name: /explore india/i }).click();
    const worldPanel = page.getByRole("tabpanel");
    await expect(worldPanel.getByRole("heading", { name: /^india$/i })).toBeVisible();
    await expect(page.getByText(/1 \/ 6 stamps collected/i).first()).toBeVisible();

    // 7. History Timeline era + Evolution of Santa
    await page.goto("/history", { waitUntil: "networkidle" });
    const historyTabs = page.getByRole("tablist", { name: /christmas timeline eras/i });
    await historyTabs.getByRole("tab", { name: /1843/i }).click();
    await expect(
      page.getByRole("heading", { name: /a christmas carol & first holiday cards/i })
    ).toBeVisible();
    await expect(page.getByText(/2 \/ 5 eras explored/i).first()).toBeVisible();
    await page.getByRole("button", { name: /sinterklaas/i }).click();
    await expect(page.getByRole("heading", { name: /^sinterklaas$/i })).toBeVisible();

    // 8. Snow Globe Builder save + reload persistence
    await page.goto("/experiences/snow-globe", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /starlit pine/i }).click();
    const plaqueInput = page.getByLabel(/plaque inscription/i);
    await plaqueInput.clear();
    await plaqueInput.fill("Evergreen Ridge");
    await page.getByRole("button", { name: /save to gallery/i }).click();
    const shelf = page.getByRole("region", { name: /saved snow globes/i });
    await expect(shelf.getByText("Evergreen Ridge")).toBeVisible();

    await page.reload({ waitUntil: "networkidle" });
    await expect(
      page.getByRole("region", { name: /saved snow globes/i }).getByText("Evergreen Ridge")
    ).toBeVisible();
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
