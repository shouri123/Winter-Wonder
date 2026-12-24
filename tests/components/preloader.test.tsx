import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { MotionPreferenceProvider } from "@/lib/preferences";
import { WinterWonderPreloader } from "@/components/layout/WinterWonderPreloader";

let mockPathname = "/";

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
}));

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
    mockPathname = "/";
    vi.useFakeTimers();
    mockMatchMedia(false);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("holds smoothly on initial load and acts as a buffer on route changes", () => {
    const { rerender } = render(
      <MotionPreferenceProvider>
        <WinterWonderPreloader />
      </MotionPreferenceProvider>
    );

    // Still visible past 1s so it never flashes too quickly
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByRole("status")).toHaveTextContent("Winter Wonder");
    expect(screen.getByRole("status")).toHaveTextContent(
      "Preparing your Christmas Wonderland"
    );

    // Completes hold + smooth fade out
    act(() => {
      vi.advanceTimersByTime(2200);
    });
    expect(screen.queryByRole("status")).not.toBeInTheDocument();

    // Navigating to another page triggers a buffer transition with destination subtitle
    mockPathname = "/village";
    rerender(
      <MotionPreferenceProvider>
        <WinterWonderPreloader />
      </MotionPreferenceProvider>
    );

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(screen.getByRole("status")).toHaveTextContent(
      "Traveling to Santa's Village"
    );

    act(() => {
      vi.advanceTimersByTime(1800);
    });
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("skips immediately when prefers-reduced-motion is enabled", () => {
    mockMatchMedia(true);
    render(
      <MotionPreferenceProvider>
        <WinterWonderPreloader />
      </MotionPreferenceProvider>
    );
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
