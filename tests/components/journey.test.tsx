import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { WonderlandProgressProvider } from "@/features/progress/WonderlandProgressProvider";
import { JourneyExperience } from "@/features/progress/JourneyExperience";
import { AppShell } from "@/components/layout/AppShell";
import {
  ACHIEVEMENT_BADGES,
  EXPLORER_PROGRESS_STORAGE_KEY,
  WONDERLAND_STATIONS,
  createDefaultProgress,
} from "@/lib/progress";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

function renderJourney() {
  return render(
    <ToastProvider>
      <WonderlandProgressProvider>
        <JourneyExperience />
      </WonderlandProgressProvider>
    </ToastProvider>
  );
}

describe("JourneyExperience & Header XP Pill", () => {
  beforeEach(() => {
    window.localStorage.clear();
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    });
  });

  it("displays current Elf Rank, XP total, Today's Challenge counter (0 / 5), all 8 badges, and station checklist links", () => {
    renderJourney();

    expect(
      screen.getByRole("heading", { level: 1, name: /my christmas journey/i })
    ).toBeInTheDocument();

    expect(screen.getAllByText("Snowflake Scout").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/^0 XP$/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/0\s*\/\s*5/)).toBeInTheDocument();

    for (const badge of ACHIEVEMENT_BADGES) {
      expect(screen.getByText(badge.title)).toBeInTheDocument();
      expect(screen.getByText(badge.description)).toBeInTheDocument();
    }

    for (const station of WONDERLAND_STATIONS) {
      const link = screen.getByRole("link", {
        name: new RegExp(`^Visit ${station.title}$`, "i"),
      });
      expect(link).toHaveAttribute("href", station.href);
    }
  });

  it("opens Reset Explorer Progress dialog, clears ww:explorer-progress on confirm, and preserves ww:wishlist", async () => {
    const user = userEvent.setup();
    const seededProgress = {
      ...createDefaultProgress(),
      xp: 145,
      unlockedBadges: ["golden-bell"],
      villagePresentsFound: ["p1", "p2", "p3", "p4", "p5"],
      completedActivities: ["village-hub"],
    };
    const wishlistPayload = JSON.stringify([
      { id: "w1", title: "Wooden Train", category: "toys" },
    ]);

    window.localStorage.setItem(
      EXPLORER_PROGRESS_STORAGE_KEY,
      JSON.stringify(seededProgress)
    );
    window.localStorage.setItem("ww:wishlist", wishlistPayload);

    renderJourney();

    expect(screen.getAllByText("Workshop Apprentice").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/^145 XP$/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/5\s*\/\s*5/)).toBeInTheDocument();

    const resetTrigger = screen.getByRole("button", {
      name: /reset explorer progress/i,
    });
    await user.click(resetTrigger);

    const dialog = screen.getByRole("dialog", {
      name: /reset explorer progress/i,
    });
    expect(dialog).toBeInTheDocument();

    await user.click(
      within(dialog).getByRole("button", { name: /confirm reset/i })
    );

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: /reset explorer progress/i })
      ).not.toBeInTheDocument();
    });

    expect(screen.getAllByText(/^0 XP$/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Snowflake Scout").length).toBeGreaterThanOrEqual(1);
    expect(window.localStorage.getItem(EXPLORER_PROGRESS_STORAGE_KEY)).toBeNull();
    expect(window.localStorage.getItem("ww:wishlist")).toBe(wishlistPayload);
  });

  it("closes the reset dialog on Escape and restores focus to the trigger button", async () => {
    const user = userEvent.setup();
    renderJourney();

    const resetTrigger = screen.getByRole("button", {
      name: /reset explorer progress/i,
    });
    resetTrigger.focus();
    await user.click(resetTrigger);

    expect(
      screen.getByRole("dialog", { name: /reset explorer progress/i })
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: /reset explorer progress/i })
      ).not.toBeInTheDocument();
    });
    expect(document.activeElement).toBe(resetTrigger);
  });

  it("renders compact XP and Elf Rank pill linking to /journey in SiteHeader desktop and mobile drawer", async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(
      EXPLORER_PROGRESS_STORAGE_KEY,
      JSON.stringify({
        ...createDefaultProgress(),
        xp: 260,
      })
    );

    render(
      <AppShell>
        <div>Home content</div>
      </AppShell>
    );

    const header = screen.getByRole("banner");
    expect(header).toHaveAttribute("data-transparent", "true");

    const desktopJourneyPill = within(header).getByRole("link", {
      name: /sleigh navigator.*260 xp|260 xp.*sleigh navigator/i,
    });
    expect(desktopJourneyPill).toHaveAttribute("href", "/journey");

    const menuTrigger = screen.getByRole("button", {
      name: /open navigation menu/i,
    });
    await user.click(menuTrigger);

    const mobileDialog = screen.getByRole("dialog", { name: /navigation/i });
    const mobileJourneyPill = within(mobileDialog).getByRole("link", {
      name: /sleigh navigator.*260 xp|260 xp.*sleigh navigator/i,
    });
    expect(mobileJourneyPill).toHaveAttribute("href", "/journey");
  });

  it("marks all 7 Wonderland stations as Visited (7 / 7) from real activity IDs and progress state", () => {
    window.localStorage.setItem(
      EXPLORER_PROGRESS_STORAGE_KEY,
      JSON.stringify({
        ...createDefaultProgress(),
        completedActivities: [
          "visit-village",
          "trivia-pass",
          "card-design",
          "add-wish-item",
          "write-letter",
        ],
        exploredEras: ["4th-century"],
        visitedCountries: ["germany"],
      })
    );

    renderJourney();

    expect(screen.getByText(/7\s*\/\s*7/)).toBeInTheDocument();
    expect(screen.getAllByText("Visited")).toHaveLength(
      WONDERLAND_STATIONS.length
    );
    expect(screen.queryByText(/ready to explore/i)).not.toBeInTheDocument();
  });
});
