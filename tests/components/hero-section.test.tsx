import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import gsap from "gsap";
import {
  HeroSection,
  resetHeroIntroForTest,
} from "@/components/sections/HeroSection";
import { MotionPreferenceProvider } from "@/lib/preferences";

function mockMatchMedia(reduced: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion") ? reduced : false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  });
}

describe("HeroSection intro video to static image with snow", () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetHeroIntroForTest();
    mockMatchMedia(false);
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("plays the intro video on initial view and transitions to static image with falling snow on end", () => {
    vi.useFakeTimers();

    const { container } = render(
      <MotionPreferenceProvider>
        <HeroSection />
      </MotionPreferenceProvider>
    );

    const section = container.querySelector("#home");
    expect(section).toHaveAttribute("data-hero-phase", "playing");

    const video = container.querySelector("video");
    expect(video).not.toBeNull();
    expect(video).not.toHaveAttribute("loop");
    expect(video).toHaveAttribute("src", "/video/hero-snowglobe.mp4");

    const heroImage = screen.getByRole("img", {
      name: /crystal christmas snowglobe/i,
    });
    expect(heroImage).toHaveAttribute(
      "src",
      expect.stringContaining("hero-snowglobe-scene.webp")
    );
    expect(heroImage.className).toContain("opacity-0");
    expect(screen.queryByTestId("hero-snow-canvas")).not.toBeInTheDocument();

    fireEvent.ended(video!);
    expect(section).toHaveAttribute("data-hero-phase", "fading");
    expect(heroImage.className).toContain("opacity-100");
    expect(screen.getByTestId("hero-snow-canvas")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(400);
    });

    expect(section).toHaveAttribute("data-hero-phase", "static");
    expect(container.querySelector("video")).toBeNull();
    expect(screen.getByTestId("hero-snow-canvas")).toBeInTheDocument();
  });

  it("falls back immediately to static image with snow if video errors", () => {
    const { container } = render(
      <MotionPreferenceProvider>
        <HeroSection />
      </MotionPreferenceProvider>
    );

    const video = container.querySelector("video");
    expect(video).not.toBeNull();

    fireEvent.error(video!);

    const section = container.querySelector("#home");
    expect(section).toHaveAttribute("data-hero-phase", "static");
    expect(container.querySelector("video")).toBeNull();
    expect(screen.getByTestId("hero-snow-canvas")).toBeInTheDocument();
  });

  it("skips intro video and animated snow canvas when reduced motion is enabled", () => {
    mockMatchMedia(true);

    const { container } = render(
      <MotionPreferenceProvider>
        <HeroSection />
      </MotionPreferenceProvider>
    );

    const section = container.querySelector("#home");
    expect(section).toHaveAttribute("data-hero-phase", "static");
    expect(container.querySelector("video")).toBeNull();
    expect(screen.queryByTestId("hero-snow-canvas")).not.toBeInTheDocument();

    const heroImage = screen.getByRole("img", {
      name: /crystal christmas snowglobe/i,
    });
    expect(heroImage.className).toContain("opacity-100");
    expect(
      screen.getByRole("heading", { level: 1, name: /believe in the magic/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /explore wonderland/i })
    ).toHaveAttribute("href", "/village");
    expect(
      screen.getByRole("link", { name: /discover the story/i })
    ).toHaveAttribute("href", "/history");
  });

  it("marks video ready on loadedData and reveals hero text and buttons", () => {
    const { container } = render(
      <MotionPreferenceProvider>
        <HeroSection />
      </MotionPreferenceProvider>
    );

    const section = container.querySelector("#home");
    expect(section).toHaveAttribute("data-video-ready", "false");

    const video = container.querySelector("video");
    expect(video).not.toBeNull();
    fireEvent.loadedData(video!);

    expect(section).toHaveAttribute("data-video-ready", "true");

    act(() => {
      gsap.globalTimeline
        .getChildren(true, true, false)
        .forEach((tween) => tween.progress(1));
    });

    expect(
      screen.getByRole("link", { name: /explore wonderland/i })
    ).toBeVisible();
    expect(
      screen.getByRole("link", { name: /discover the story/i })
    ).toBeVisible();
  });
});

