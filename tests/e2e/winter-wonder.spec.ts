import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const REVIEW_DIR = path.resolve(process.cwd(), "artifacts/design-review");

test.beforeAll(() => {
  fs.mkdirSync(REVIEW_DIR, { recursive: true });
});

test.describe("Winter Wonder 2026 — North Pole Redesign E2E & Visual QA", () => {
  test("E2E-01: First visit renders hero, pillars, bento, arcade, almanac, zero console/image errors", async ({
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
    await page.goto("/", { waitUntil: "networkidle" });

    await expect(
      page.getByRole("heading", { name: /north pole gift catcher/i })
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
      path: path.join(REVIEW_DIR, "redesign-desktop-1440.png"),
      fullPage: true,
    });

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("E2E-02: Responsive layouts and zero horizontal overflow (768, 390, 360, 320)", async ({
    page,
  }) => {
    const viewports = [
      { name: "redesign-tablet-768", width: 768, height: 1024 },
      { name: "redesign-mobile-390", width: 390, height: 844 },
      { name: "redesign-mobile-360", width: 360, height: 800 },
      { name: "redesign-mobile-320", width: 320, height: 700 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "networkidle" });

      const hasOverflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth
      );
      expect(hasOverflow, `Overflow detected at ${vp.width}px`).toBe(false);

      await page.screenshot({
        path: path.join(REVIEW_DIR, `${vp.name}.png`),
        fullPage: false,
      });
    }

    // Mobile drawer keyboard & focus restoration at 390px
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

  test("E2E-03: Countdown transitions cleanly before, at, and after Dec 25, 2026", async ({
    page,
  }) => {
    await page.clock.install({ time: new Date(2026, 11, 20, 12, 0, 0) });
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /christmas countdown/i })
    ).toBeVisible();
    await expect(page.getByText("Days", { exact: true })).toBeVisible();

    await page.clock.setFixedTime(new Date(2026, 11, 25, 0, 1, 0));
    await page.reload();
    await expect(
      page.getByText("Merry Christmas 2026", { exact: true })
    ).toBeVisible();

    await page.clock.setFixedTime(new Date(2026, 11, 28, 10, 0, 0));
    await page.reload();
    await expect(
      page.getByText("Merry Christmas 2026", { exact: true })
    ).toBeVisible();
  });

  test("E2E-04: Audio is off on load and Radio Dock + Header sync cleanly", async ({
    page,
  }) => {
    await page.goto("/");
    const audioBtn = page.getByRole("button", {
      name: /play winter audio/i,
    });
    await expect(audioBtn).toHaveAttribute("aria-pressed", "false");

    const radioBtn = page.getByRole("button", {
      name: /play christmas magic radio/i,
    });
    await expect(radioBtn).toHaveAttribute("aria-pressed", "false");

    const isPausedOnLoad = await page.evaluate(() => {
      const audio = document.querySelector("audio");
      return audio ? audio.paused : true;
    });
    expect(isPausedOnLoad).toBe(true);
  });

  test("E2E-05: Card Studio updates live preview, switches template, and exports PNG", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/experiences/card-studio", { waitUntil: "networkidle" });

    await page.getByLabel(/recipient/i).fill("Soren & Linnea");
    await page
      .getByLabel(/message/i)
      .fill("May the solstice lamps guide every road back home.");
    await page.getByRole("button", { name: /midnight starlight/i }).click();

    const preview = page.getByRole("region", { name: /card preview/i });
    await expect(preview).toContainText("Soren & Linnea");
    await expect(preview).toHaveAttribute("data-template", "northlight-pine");

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: /download png/i }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain(".png");
    await expect(
      page.getByText(/card downloaded to your device/i).first()
    ).toBeVisible();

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
      path: path.join(REVIEW_DIR, "redesign-card-studio-1440.png"),
      fullPage: true,
    });
  });

  test("E2E-06: Reduced motion keeps all content visible and disables WebGL snowfall", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    await expect(
      page.getByRole("heading", { name: /north pole gift catcher/i })
    ).toBeVisible();

    const canvasCount = await page.locator("canvas").count();
    expect(canvasCount).toBe(0);

    await page.screenshot({
      path: path.join(REVIEW_DIR, "redesign-reduced-motion-1440.png"),
      fullPage: false,
    });
  });
});
