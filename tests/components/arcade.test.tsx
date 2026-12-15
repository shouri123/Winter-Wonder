import { describe, expect, it, beforeEach, vi, afterEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { ArcadeSection } from "@/components/sections/ArcadeSection";

describe("ArcadeSection interactive mini-games", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("runs Starlight Gift Catcher, awards points on catch, and ends cleanly", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTime,
    });

    render(
      <ToastProvider>
        <ArcadeSection />
      </ToastProvider>
    );

    const scoreEl = screen.getByTestId("arcade-score");
    expect(scoreEl).toHaveTextContent("0");

    await user.click(screen.getByRole("button", { name: /play round/i }));
    const giftBtn = await screen.findByRole("button", { name: /catch gift/i });
    await user.click(giftBtn);

    expect(Number(scoreEl.textContent)).toBeGreaterThanOrEqual(10);

    await act(async () => {
      vi.advanceTimersByTime(21000);
    });
    expect(
      screen.getByRole("button", { name: /play round/i })
    ).not.toBeDisabled();
  });

  it("allows matching pairs and resetting Nordic Ornament Memory Match", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <ArcadeSection />
      </ToastProvider>
    );

    expect(screen.getByText(/pairs found:/i)).toHaveTextContent("0 / 4");
    const tiles = screen.getAllByRole("button", { name: /ornament tile/i });
    expect(tiles).toHaveLength(8);

    // Click tiles until a pair matches deterministically by reading data-ornament in test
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

  it("awards +5 bonus points for correct Christmas Lore Trivia answer", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <ArcadeSection />
      </ToastProvider>
    );

    const scoreEl = screen.getByTestId("arcade-score");
    const before = Number(scoreEl.textContent);

    await user.click(
      screen.getByRole("button", { name: /germany \(16th century\)/i })
    );
    expect(Number(scoreEl.textContent)).toBe(before + 5);
    expect(screen.getByText(/correct!/i)).toBeInTheDocument();
  });
});
