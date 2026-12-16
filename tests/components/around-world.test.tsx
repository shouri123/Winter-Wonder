import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { WonderlandProgressProvider } from "@/features/progress/WonderlandProgressProvider";
import { AroundWorldExperience } from "@/features/world/AroundWorldExperience";
import { EXPLORER_PROGRESS_STORAGE_KEY } from "@/lib/progress";

function renderAroundWorldWithProgress() {
  return render(
    <ToastProvider>
      <WonderlandProgressProvider>
        <AroundWorldExperience />
      </WonderlandProgressProvider>
    </ToastProvider>
  );
}

describe("AroundWorldExperience (/around-the-world)", () => {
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

  it("renders the interactive vector atlas map and country selector with all 6 featured countries", async () => {
    const user = userEvent.setup();
    render(<AroundWorldExperience />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /christmas around the world/i,
      })
    ).toBeInTheDocument();

    const mapRegion = screen.getByRole("region", {
      name: /interactive winter world atlas/i,
    });
    expect(mapRegion.querySelector("svg")).toBeInTheDocument();

    const tablist = screen.getByRole("tablist", {
      name: /christmas world countries/i,
    });
    const tabs = within(tablist).getAllByRole("tab");
    expect(tabs).toHaveLength(6);

    for (const countryName of [
      "Germany",
      "Japan",
      "Mexico",
      "Sweden",
      "Philippines",
      "India",
    ]) {
      expect(
        within(tablist).getByRole("tab", { name: new RegExp(countryName, "i") })
      ).toBeInTheDocument();
      const mapPin = within(mapRegion).getByRole("button", {
        name: new RegExp(`explore ${countryName}`, "i"),
      });
      expect(mapPin).toHaveClass("min-h-11", "min-w-11");
    }

    // Keyboard navigation across country tabs moves focus & updates selected country
    tabs[0].focus();
    await user.keyboard("{ArrowRight}");
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(screen.getAllByText(/1\s*\/\s*6 stamps collected/i).length).toBeGreaterThanOrEqual(1);
  });

  it("displays Goa, Kolkata, and Northeast India traditions, food, celebrations, customs, and history when selecting India", async () => {
    const user = userEvent.setup();
    render(<AroundWorldExperience />);

    const mapRegion = screen.getByRole("region", {
      name: /interactive winter world atlas/i,
    });
    await user.click(
      within(mapRegion).getByRole("button", { name: /explore india/i })
    );

    const panel = screen.getByRole("tabpanel");
    expect(
      within(panel).getByRole("heading", { name: /^india$/i })
    ).toBeInTheDocument();
    expect(within(panel).getAllByText(/goa/i).length).toBeGreaterThanOrEqual(1);
    expect(within(panel).getAllByText(/kolkata/i).length).toBeGreaterThanOrEqual(
      1
    );
    expect(
      within(panel).getAllByText(/northeast/i).length
    ).toBeGreaterThanOrEqual(1);

    expect(
      within(panel).getByRole("heading", { name: /^traditions$/i })
    ).toBeInTheDocument();
    expect(
      within(panel).getByRole("heading", { name: /^traditional food$/i })
    ).toBeInTheDocument();
    expect(
      within(panel).getByRole("heading", { name: /^local celebrations$/i })
    ).toBeInTheDocument();
    expect(
      within(panel).getByRole("heading", { name: /^unique customs$/i })
    ).toBeInTheDocument();
    expect(
      within(panel).getByRole("heading", { name: /^historical background$/i })
    ).toBeInTheDocument();
  });

  it("collects stamps across all 6 countries, updates Explorer Passport to 6 / 6, and unlocks world-traveler", async () => {
    const user = userEvent.setup();
    renderAroundWorldWithProgress();

    expect(
      screen.getAllByText(/0\s*\/\s*6 stamps collected/i).length
    ).toBeGreaterThanOrEqual(1);

    const tablist = screen.getByRole("tablist", {
      name: /christmas world countries/i,
    });
    const tabs = within(tablist).getAllByRole("tab");

    for (const tab of tabs) {
      await user.click(tab);
    }

    expect(
      screen.getAllByText(/6\s*\/\s*6 stamps collected/i).length
    ).toBeGreaterThanOrEqual(1);
    expect(
      screen.getAllByText(/world traveler unlocked/i).length
    ).toBeGreaterThanOrEqual(1);

    const stored = JSON.parse(
      window.localStorage.getItem(EXPLORER_PROGRESS_STORAGE_KEY) ?? "{}"
    ) as { visitedCountries?: string[]; unlockedBadges?: string[] };

    expect(stored.visitedCountries).toEqual(
      expect.arrayContaining([
        "germany",
        "japan",
        "mexico",
        "sweden",
        "philippines",
        "india",
      ])
    );
    expect(stored.visitedCountries).toHaveLength(6);
    expect(stored.unlockedBadges).toContain("world-traveler");
  });

  it("supports standalone stamp collection to 6 / 6 outside WonderlandProgressProvider", async () => {
    const user = userEvent.setup();
    render(<AroundWorldExperience />);

    const tablist = screen.getByRole("tablist", {
      name: /christmas world countries/i,
    });
    const tabs = within(tablist).getAllByRole("tab");

    for (const tab of tabs) {
      await user.click(tab);
    }

    expect(
      screen.getAllByText(/6\s*\/\s*6 stamps collected/i).length
    ).toBeGreaterThanOrEqual(1);
    expect(
      screen.getAllByText(/world traveler unlocked/i).length
    ).toBeGreaterThanOrEqual(1);
  });
});
