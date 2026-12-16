import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { WonderlandProgressProvider } from "@/features/progress/WonderlandProgressProvider";
import { MotionPreferenceProvider } from "@/lib/preferences";
import { ArcadeHub } from "@/features/arcade/ArcadeHub";
import { DeliveryMissionGame } from "@/features/arcade/DeliveryMissionGame";
import { SantasMysteryGame } from "@/features/arcade/SantasMysteryGame";
import { HistoryTriviaGame } from "@/features/arcade/HistoryTriviaGame";
import { EXPLORER_PROGRESS_STORAGE_KEY } from "@/lib/progress";

let mockSearchParams = new URLSearchParams();

vi.mock("next/navigation", () => ({
  usePathname: () => "/arcade",
  useSearchParams: () => mockSearchParams,
}));

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <MotionPreferenceProvider>
      <ToastProvider>
        <WonderlandProgressProvider>{ui}</WonderlandProgressProvider>
      </ToastProvider>
    </MotionPreferenceProvider>
  );
}

describe("Christmas Games Arcade (/arcade)", () => {
  beforeEach(() => {
    window.localStorage.clear();
    mockSearchParams = new URLSearchParams();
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

  afterEach(() => {
    vi.useRealTimers();
  });

  it("filters games by category and selects deep-linked ?game=mystery", async () => {
    mockSearchParams = new URLSearchParams("game=mystery");
    const user = userEvent.setup();
    renderWithProviders(<ArcadeHub />);

    // Deep-linked ?game=mystery opens Santa's Mystery immediately
    expect(
      screen.getByRole("heading", { name: /chapter 1 — the missing brass key/i })
    ).toBeInTheDocument();

    const categoryTabs = screen.getByRole("tablist", {
      name: /arcade game categories/i,
    });

    // Filter to Santa's Missions
    await user.click(
      within(categoryTabs).getByRole("tab", { name: /santa's missions/i })
    );
    expect(
      screen.getByRole("heading", { name: /santa's delivery mission/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /chapter 1 — the missing brass key/i })
    ).not.toBeInTheDocument();

    // Filter to Puzzle Games
    await user.click(
      within(categoryTabs).getByRole("tab", { name: /puzzle games/i })
    );
    expect(
      screen.getByRole("heading", { name: /chapter 1 — the missing brass key/i })
    ).toBeInTheDocument();

    // Filter to Classic & Memory
    await user.click(
      within(categoryTabs).getByRole("tab", { name: /classic & memory/i })
    );
    expect(
      screen.getByRole("heading", { name: /starlight gift catcher/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /nordic ornament memory match/i })
    ).toBeInTheDocument();

    // Filter to Trivia
    await user.click(within(categoryTabs).getByRole("tab", { name: /trivia/i }));
    expect(
      screen.getByRole("heading", { name: /christmas history trivia/i })
    ).toBeInTheDocument();
  });

  it("completes all 3 chapters of SantasMysteryGame using clues and unlocks mystery-solver", async () => {
    const user = userEvent.setup();
    renderWithProviders(<SantasMysteryGame />);

    // Chapter 1 — The Missing Brass Key (12 - 24 - 25)
    expect(
      screen.getByRole("heading", { name: /chapter 1 — the missing brass key/i })
    ).toBeInTheDocument();

    // Progressive hint toggle
    await user.click(screen.getByRole("button", { name: /show hint/i }));
    expect(screen.getByText(/hide hint/i)).toBeInTheDocument();

    await user.click(
      within(screen.getByRole("group", { name: /first notch/i })).getByRole(
        "button",
        { name: "12" }
      )
    );
    await user.click(
      within(screen.getByRole("group", { name: /second notch/i })).getByRole(
        "button",
        { name: "24" }
      )
    );
    await user.click(
      within(screen.getByRole("group", { name: /third notch/i })).getByRole(
        "button",
        { name: "25" }
      )
    );
    await user.click(screen.getByRole("button", { name: /unlock brass lock/i }));

    // Chapter 2 — The Reindeer Flight Cipher (Dasher -> Dancer -> Rudolph)
    expect(
      await screen.findByRole("heading", {
        name: /chapter 2 — the reindeer flight cipher/i,
      })
    ).toBeInTheDocument();

    const dialGroup = screen.getByRole("group", {
      name: /reindeer flight dial/i,
    });
    await user.click(within(dialGroup).getByRole("button", { name: "Dasher" }));
    await user.click(within(dialGroup).getByRole("button", { name: "Dancer" }));
    await user.click(within(dialGroup).getByRole("button", { name: "Rudolph" }));
    await user.click(
      screen.getByRole("button", { name: /verify flight cipher/i })
    );

    // Chapter 3 — Santa's Secret Room (Lantern -> Bell -> Star)
    expect(
      await screen.findByRole("heading", {
        name: /chapter 3 — santa's secret room/i,
      })
    ).toBeInTheDocument();

    const sequenceGroup = screen.getByRole("group", {
      name: /clocktower midnight sequence/i,
    });
    await user.click(
      within(sequenceGroup).getByRole("button", { name: "Lantern" })
    );
    await user.click(within(sequenceGroup).getByRole("button", { name: "Bell" }));
    await user.click(within(sequenceGroup).getByRole("button", { name: "Star" }));
    await user.click(
      screen.getByRole("button", { name: /open secret room/i })
    );

    expect(
      await screen.findByText(/mystery solver unlocked/i)
    ).toBeInTheDocument();

    const stored = JSON.parse(
      window.localStorage.getItem(EXPLORER_PROGRESS_STORAGE_KEY) ?? "{}"
    ) as { mysteryChapterSolved?: number; unlockedBadges?: string[]; xp?: number };
    expect(stored.mysteryChapterSolved).toBe(3);
    expect(stored.unlockedBadges).toContain("mystery-solver");
    expect((stored.xp ?? 0) >= 120).toBe(true);
  });

  it("answers all 5 questions in HistoryTriviaGame and unlocks history-detective at >= 4/5", async () => {
    const user = userEvent.setup();
    renderWithProviders(<HistoryTriviaGame />);

    const correctAnswers = [
      /a visit from st\. nicholas/i,
      /^1843$/,
      /^germany$/i,
      /^sinterklaas$/i,
      /kurisumasu keki/i,
    ];

    for (let i = 0; i < correctAnswers.length; i += 1) {
      expect(
        screen.getByText(new RegExp(`question ${i + 1} of 5`, "i"))
      ).toBeInTheDocument();

      await user.click(
        screen.getByRole("button", { name: correctAnswers[i] })
      );
      expect(screen.getByText(/correct!/i)).toBeInTheDocument();

      const nextButton = screen.getByRole("button", {
        name: i < 4 ? /next question/i : /see final score/i,
      });
      await user.click(nextButton);
    }

    expect(
      screen.getByRole("heading", { name: /final score:\s*5\s*\/\s*5/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/history detective unlocked/i)
    ).toBeInTheDocument();

    const stored = JSON.parse(
      window.localStorage.getItem(EXPLORER_PROGRESS_STORAGE_KEY) ?? "{}"
    ) as {
      completedActivities?: string[];
      unlockedBadges?: string[];
    };
    expect(stored.completedActivities).toContain("trivia-pass");
    expect(stored.unlockedBadges).toContain("history-detective");
  });

  it("starts DeliveryMissionGame, shows playing HUD, and handles keyboard & button drop without Canvas errors in JSDOM", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTime,
    });

    renderWithProviders(<DeliveryMissionGame />);

    expect(
      screen.getByRole("heading", { name: /santa's delivery mission/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /start mission/i }));

    expect(
      screen.getByRole("button", { name: /drop present/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /move up/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /move down/i })
    ).toBeInTheDocument();
    expect(screen.getByTestId("delivery-timer")).toHaveTextContent("45s");
    expect(screen.getByTestId("delivery-shields")).toHaveTextContent("3");

    // Keyboard altitude & spacebar drop
    await user.keyboard("{ArrowUp}");
    expect(screen.getByTestId("delivery-altitude")).toHaveTextContent(/high/i);

    await user.keyboard("{ArrowDown}");
    expect(screen.getByTestId("delivery-altitude")).toHaveTextContent(/mid/i);

    await user.keyboard(" ");
    await user.click(screen.getByRole("button", { name: /drop present/i }));

    // Advance timer slightly so parcel resolves and timer ticks without throwing in JSDOM
    await act(async () => {
      vi.advanceTimersByTime(1500);
    });

    expect(
      Number(screen.getByTestId("delivery-timer").textContent?.replace("s", ""))
    ).toBeLessThanOrEqual(44);

    // Finish run records progress cleanly
    await user.click(screen.getByRole("button", { name: /finish run/i }));
    expect(
      screen.getByText(/delivery flight complete/i)
    ).toBeInTheDocument();
  });

  it("does not unlock history-detective when HistoryTriviaGame score is below 4/5 and honors reducedMotion in DeliveryMissionGame", async () => {
    const user = userEvent.setup();
    renderWithProviders(<HistoryTriviaGame />);

    const wrongFirstTwoThenCorrect = [
      /the nutcracker/i,
      /^1776$/,
      /^germany$/i,
      /^sinterklaas$/i,
      /kurisumasu keki/i,
    ];

    for (let i = 0; i < wrongFirstTwoThenCorrect.length; i += 1) {
      await user.click(
        screen.getByRole("button", { name: wrongFirstTwoThenCorrect[i] })
      );
      await user.click(
        screen.getByRole("button", {
          name: i < 4 ? /next question/i : /see final score/i,
        })
      );
    }

    expect(
      screen.getByRole("heading", { name: /final score:\s*3\s*\/\s*5/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/history detective unlocked/i)
    ).not.toBeInTheDocument();

    const stored = JSON.parse(
      window.localStorage.getItem(EXPLORER_PROGRESS_STORAGE_KEY) ?? "{}"
    ) as { unlockedBadges?: string[] };
    expect(stored.unlockedBadges ?? []).not.toContain("history-detective");

    // Verify reducedMotion renders Calm Step Mode in DeliveryMissionGame
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query.includes("reduced-motion"),
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    });

    renderWithProviders(<DeliveryMissionGame />);
    expect(screen.getByText(/calm step mode/i)).toBeInTheDocument();
  });

  it("awards 0 XP when DeliveryMissionGame finishes early with 0 gifts delivered", async () => {
    const user = userEvent.setup();
    renderWithProviders(<DeliveryMissionGame />);

    await user.click(screen.getByRole("button", { name: /start mission/i }));
    await user.click(screen.getByRole("button", { name: /finish run/i }));

    expect(screen.getByText(/0 xp awarded/i)).toBeInTheDocument();

    const stored = JSON.parse(
      window.localStorage.getItem(EXPLORER_PROGRESS_STORAGE_KEY) ?? "{}"
    ) as { xp?: number; completedActivities?: string[] };
    expect(stored.xp ?? 0).toBe(0);
    expect(stored.completedActivities ?? []).not.toContain(
      "game-delivery-mission"
    );
  });

  it("awards +40 XP once for DeliveryMissionGame and saves replay scores without farming XP", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTime,
    });

    renderWithProviders(<DeliveryMissionGame />);

    // Run 1: deliver a gift over the first chimney
    await user.click(screen.getByRole("button", { name: /start mission/i }));
    await act(async () => {
      vi.advanceTimersByTime(800);
    });
    await user.click(screen.getByRole("button", { name: /drop present/i }));
    await act(async () => {
      vi.advanceTimersByTime(700);
    });

    expect(Number(screen.getByTestId("delivery-gifts").textContent)).toBeGreaterThanOrEqual(1);
    await user.click(screen.getByRole("button", { name: /finish run/i }));

    expect(screen.getByText(/\(\+40 XP\)/i)).toBeInTheDocument();

    const afterFirstRun = JSON.parse(
      window.localStorage.getItem(EXPLORER_PROGRESS_STORAGE_KEY) ?? "{}"
    ) as { xp?: number; deliveryBestScore?: number; completedActivities?: string[] };
    expect(afterFirstRun.xp).toBe(40);
    expect(afterFirstRun.deliveryBestScore).toBeGreaterThanOrEqual(25);
    expect(afterFirstRun.completedActivities).toContain("game-delivery-mission");

    // Run 2 (replay): deliver a gift again and confirm XP stays at 40
    await user.click(screen.getByRole("button", { name: /play again/i }));
    await act(async () => {
      vi.advanceTimersByTime(800);
    });
    await user.click(screen.getByRole("button", { name: /drop present/i }));
    await act(async () => {
      vi.advanceTimersByTime(700);
    });

    expect(Number(screen.getByTestId("delivery-gifts").textContent)).toBeGreaterThanOrEqual(1);
    await user.click(screen.getByRole("button", { name: /finish run/i }));

    expect(
      screen.getByText(/mission complete — replay score saved/i)
    ).toBeInTheDocument();
    expect(screen.queryByText(/\(\+40 XP\)/i)).not.toBeInTheDocument();

    const afterReplay = JSON.parse(
      window.localStorage.getItem(EXPLORER_PROGRESS_STORAGE_KEY) ?? "{}"
    ) as { xp?: number; deliveryBestScore?: number };
    expect(afterReplay.xp).toBe(40);
    expect(afterReplay.deliveryBestScore).toBeGreaterThanOrEqual(25);
  });
});
