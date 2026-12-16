import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { WonderlandProgressProvider } from "@/features/progress/WonderlandProgressProvider";
import { HistoryExperience } from "@/features/history/HistoryExperience";
import { EXPLORER_PROGRESS_STORAGE_KEY } from "@/lib/progress";

function renderHistoryWithProgress() {
  return render(
    <ToastProvider>
      <WonderlandProgressProvider>
        <HistoryExperience />
      </WonderlandProgressProvider>
    </ToastProvider>
  );
}

describe("HistoryExperience (/history)", () => {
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

  it("renders all 5 timeline eras, selects 1843 via click/keyboard, updates Time Machine panel and era progress (1 / 5 -> 2 / 5)", async () => {
    const user = userEvent.setup();
    render(<HistoryExperience />);

    expect(
      screen.getByRole("heading", { level: 1, name: /interactive christmas history/i })
    ).toBeInTheDocument();

    const tablist = screen.getByRole("tablist", {
      name: /christmas timeline eras/i,
    });
    const tabs = within(tablist).getAllByRole("tab");
    expect(tabs).toHaveLength(5);

    expect(screen.getAllByText(/1\s*\/\s*5 eras explored/i).length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByRole("heading", { name: /midwinter light & nicholas of myra/i })
    ).toBeInTheDocument();

    // Keyboard navigation from first tab moves to 1823, then clicking 1843 or ArrowRight again
    tabs[0].focus();
    await user.keyboard("{ArrowRight}");
    expect(
      screen.getByRole("heading", { name: /a visit from st\. nicholas/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/2\s*\/\s*5 eras explored/i).length).toBeGreaterThanOrEqual(1);

    // Select 1843 directly via tab click (fresh standalone render check for exact 1/5 -> 2/5 transition)
    const tab1843 = within(tablist).getByRole("tab", { name: /1843/i });
    await user.click(tab1843);
    expect(tab1843).toHaveAttribute("aria-selected", "true");

    const panel = screen.getByRole("tabpanel");
    expect(
      within(panel).getByRole("heading", {
        name: /a christmas carol & first holiday cards/i,
      })
    ).toBeInTheDocument();
    expect(within(panel).getByText(/did you know\?/i)).toBeInTheDocument();
    expect(within(panel).getByText(/charles dickens/i)).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: /test your knowledge in history trivia/i,
      })
    ).toHaveAttribute("href", "/arcade?game=trivia");
  });

  it("updates era progress cleanly from 1 / 5 to 2 / 5 when selecting 1843 directly", async () => {
    const user = userEvent.setup();
    renderHistoryWithProgress();

    expect(screen.getAllByText(/1\s*\/\s*5 eras explored/i).length).toBeGreaterThanOrEqual(1);

    const tablist = screen.getByRole("tablist", {
      name: /christmas timeline eras/i,
    });
    await user.click(within(tablist).getByRole("tab", { name: /1843/i }));

    expect(screen.getAllByText(/2\s*\/\s*5 eras explored/i).length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByRole("heading", {
        name: /a christmas carol & first holiday cards/i,
      })
    ).toBeInTheDocument();
  });

  it("switches stages in The Evolution of Santa Claus (Saint Nicholas -> Sinterklaas -> Modern Santa Claus)", async () => {
    const user = userEvent.setup();
    render(<HistoryExperience />);

    expect(
      screen.getByRole("heading", { name: /the evolution of santa claus/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /historical saint nicholas/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /sinterklaas/i }));
    expect(
      screen.getByRole("heading", { name: /^sinterklaas$/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/the netherlands & new amsterdam/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /modern santa claus/i }));
    expect(
      screen.getByRole("heading", { name: /^modern santa claus$/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/global holiday culture/i)).toBeInTheDocument();
  });

  it("explores all 5 eras and unlocks History Detective in ww:explorer-progress", async () => {
    const user = userEvent.setup();
    renderHistoryWithProgress();

    const tablist = screen.getByRole("tablist", {
      name: /christmas timeline eras/i,
    });
    const tabs = within(tablist).getAllByRole("tab");

    for (const tab of tabs) {
      await user.click(tab);
    }

    expect(screen.getAllByText(/5\s*\/\s*5 eras explored/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/history detective unlocked/i)).toBeInTheDocument();

    const stored = JSON.parse(
      window.localStorage.getItem(EXPLORER_PROGRESS_STORAGE_KEY) ?? "{}"
    ) as { exploredEras?: string[]; unlockedBadges?: string[] };

    expect(stored.exploredEras).toEqual(
      expect.arrayContaining(["4th-century", "1823", "1843", "1840s", "1930s"])
    );
    expect(stored.exploredEras).toHaveLength(5);
    expect(stored.unlockedBadges).toContain("history-detective");
  });
});
