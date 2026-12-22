import React from "react";
import { describe, expect, it, beforeEach, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { WonderlandProgressProvider } from "@/features/progress/WonderlandProgressProvider";
import { MotionPreferenceProvider } from "@/lib/preferences";
import { JourneyExperience } from "@/features/progress/JourneyExperience";
import { HistoryExperience } from "@/features/history/HistoryExperience";
import { VillageExperience } from "@/features/village/VillageExperience";
import { AroundWorldExperience } from "@/features/world/AroundWorldExperience";
import { CreateStudioHub } from "@/features/create/CreateStudioHub";
import { StatsBannerSection } from "@/components/sections/StatsBannerSection";

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <MotionPreferenceProvider>
      <ToastProvider>
        <WonderlandProgressProvider>{ui}</WonderlandProgressProvider>
      </ToastProvider>
    </MotionPreferenceProvider>
  );
}

describe("Redistributed Wonderland Experiences & Homepage Countdown", () => {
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

  it("renders honest StatsBannerSection with real live metrics", () => {
    render(<StatsBannerSection />);
    expect(screen.getByText(/wonderland wings/i)).toBeInTheDocument();
    expect(screen.getByText(/world traditions/i)).toBeInTheDocument();
    expect(screen.getByTestId("stats-deed-count")).toHaveTextContent("12");
    expect(screen.getByTestId("stats-days-count")).toBeInTheDocument();
  });

  it("hosts Kindness Tracker inside JourneyExperience and persists good deeds locally", async () => {
    const user = userEvent.setup({ delay: null });
    renderWithProviders(<JourneyExperience />);

    expect(screen.getByTestId("journey-deed-count")).toHaveTextContent("12");
    await user.click(screen.getByRole("button", { name: /log a good deed/i }));

    expect(screen.getByTestId("journey-deed-count")).toHaveTextContent("13");
    expect(window.localStorage.getItem("ww:good-deeds")).toBe("13");
  });

  it("hosts Winter Almanac field notes and Jolabokaflod fact check inside HistoryExperience", async () => {
    const user = userEvent.setup({ delay: null });
    renderWithProviders(<HistoryExperience />);

    expect(
      screen.getByRole("heading", { name: /midwinter field notes/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Jolabokaflod" }));
    expect(
      screen.getByText(/Correct! Jolabokaflod means Christmas Book Flood\./i)
    ).toBeInTheDocument();
  });

  it("hosts Reindeer Barn Flight Crew profiles inside VillageExperience", () => {
    renderWithProviders(<VillageExperience />);

    expect(
      screen.getByRole("heading", { name: /meet the north pole flight crew/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^dasher$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^rudolph$/i })).toBeInTheDocument();
  });

  it("hosts Hearth Kitchen seasonal recipes inside AroundWorldExperience", async () => {
    const user = userEvent.setup({ delay: null });
    renderWithProviders(<AroundWorldExperience />);

    expect(
      screen.getByRole("heading", { name: /hearth kitchen recipes/i })
    ).toBeInTheDocument();
    const openButtons = screen.getAllByRole("button", { name: /open recipe/i });
    await user.click(openButtons[0]);

    expect(
      screen.getByRole("dialog", { name: /spiced gingerbread latte/i })
    ).toBeInTheDocument();
  });

  it("hosts Shared Memories & North Pole Wall inside CreateStudioHub and saves local postcards", async () => {
    const user = userEvent.setup({ delay: null });
    renderWithProviders(<CreateStudioHub />);

    await user.click(
      screen.getByRole("button", { name: /share your experience/i })
    );
    const dialog = screen.getByRole("dialog");

    await user.type(within(dialog).getByLabelText(/your name/i), "Maya R.");
    await user.type(
      within(dialog).getByLabelText(/city or region/i),
      "Montreal, CA"
    );
    await user.type(
      within(dialog).getByLabelText(/story or wish/i),
      "Skating along the canal under warm lanterns."
    );
    await user.click(
      within(dialog).getByRole("button", { name: /save to wall/i })
    );

    expect(
      screen.getByRole("heading", { name: /maya r\./i })
    ).toBeInTheDocument();
    expect(screen.getByText(/montreal, ca/i)).toBeInTheDocument();
    expect(
      screen.getAllByText(/saved on this device/i).length
    ).toBeGreaterThanOrEqual(1);
  }, 15000);
});
