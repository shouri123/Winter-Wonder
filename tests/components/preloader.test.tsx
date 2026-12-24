import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { MotionPreferenceProvider } from "@/lib/preferences";
import { WinterWonderPreloader } from "@/components/layout/WinterWonderPreloader";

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

describe("WinterWonderPreloader", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    vi.useFakeTimers();
    mockMatchMedia(false);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows once on first session view and fades out cleanly", () => {
    const { unmount } = render(
      <MotionPreferenceProvider>
        <WinterWonderPreloader />
      </MotionPreferenceProvider>
    );

    const status = screen.getByRole("status", {
      name: /loading winter wonder/i,
    });
    expect(status).toBeInTheDocument();
    expect(status).toHaveTextContent("Winter Wonder");
    expect(window.sessionStorage.getItem("ww:preloader-seen")).toBe("1");

    act(() => {
      vi.advanceTimersByTime(1600);
    });

    expect(
      screen.queryByRole("status", { name: /loading winter wonder/i })
    ).not.toBeInTheDocument();

    unmount();

    // Repeat visit in the same session skips preloader entirely.
    render(
      <MotionPreferenceProvider>
        <WinterWonderPreloader />
      </MotionPreferenceProvider>
    );
    expect(
      screen.queryByRole("status", { name: /loading winter wonder/i })
    ).not.toBeInTheDocument();
  });

  it("skips immediately when prefers-reduced-motion is enabled", () => {
    mockMatchMedia(true);
    render(
      <MotionPreferenceProvider>
        <WinterWonderPreloader />
      </MotionPreferenceProvider>
    );
    expect(
      screen.queryByRole("status", { name: /loading winter wonder/i })
    ).not.toBeInTheDocument();
  });
});
