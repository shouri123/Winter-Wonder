import React from "react";
import { describe, expect, it, beforeEach, vi, afterEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { WonderlandProgressProvider } from "@/features/progress/WonderlandProgressProvider";
import {
  OrnamentMemoryMatch,
  StarlightGiftCatcher,
} from "@/features/arcade/ClassicParlourGames";
import { HistoryTriviaGame } from "@/features/arcade/HistoryTriviaGame";

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <ToastProvider>
      <WonderlandProgressProvider>{ui}</WonderlandProgressProvider>
    </ToastProvider>
  );
}

describe("Parlour Arcade mini-games inside /arcade", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("runs StarlightGiftCatcher, awards points on catch, and ends cleanly", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTime,
    });

    renderWithProviders(<StarlightGiftCatcher />);

    await user.click(screen.getByRole("button", { name: /play round/i }));
    const giftBtn = await screen.findByRole("button", { name: /catch gift/i });
    await user.click(giftBtn);

    expect(screen.getAllByText("10").length).toBeGreaterThanOrEqual(1);

    await act(async () => {
      vi.advanceTimersByTime(21000);
    });
    expect(
      screen.getByRole("button", { name: /play round/i })
    ).not.toBeDisabled();
  });

  it("allows matching pairs and resetting OrnamentMemoryMatch", async () => {
    const user = userEvent.setup({ delay: null });
    renderWithProviders(<OrnamentMemoryMatch />);

    expect(screen.getByText(/pairs found:/i)).toHaveTextContent("0 / 4");
    const tiles = screen.getAllByRole("button", { name: /ornament tile/i });
    expect(tiles).toHaveLength(8);

    const first = tiles[0];
    const targetKind = first.getAttribute("data-ornament");
    const matching = tiles.find(
      (btn, idx) => idx !== 0 && btn.getAttribute("data-ornament") === targetKind
    );
    expect(matching).toBeDefined();

    await user.click(first);
    await user.click(matching!);
    expect(screen.getByText(/pairs found:/i)).toHaveTextContent("1 / 4");

    await user.click(screen.getByRole("button", { name: /shuffle tiles/i }));
    expect(screen.getByText(/pairs found:/i)).toHaveTextContent("0 / 4");
  });

  it("scores correct answers in HistoryTriviaGame", async () => {
    const user = userEvent.setup({ delay: null });
    renderWithProviders(<HistoryTriviaGame />);

    expect(screen.getByText(/question 1 of 5/i)).toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: /a visit from st\. nicholas/i })
    );
    expect(screen.getByText(/correct!/i)).toBeInTheDocument();
  });
});
