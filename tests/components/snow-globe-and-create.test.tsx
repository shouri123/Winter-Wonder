import { describe, expect, it, vi, beforeEach } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { AudioProvider } from "@/features/audio/AudioProvider";
import { MotionPreferenceProvider } from "@/lib/preferences";
import { WonderlandProgressProvider } from "@/features/progress/WonderlandProgressProvider";
import { SnowGlobeBuilder } from "@/features/snow-globe/SnowGlobeBuilder";
import {
  DEFAULT_SNOW_GLOBE_CONFIG,
  renderSnowGlobeToCanvas,
} from "@/features/snow-globe/snowGlobeRenderer";
import { CreateStudioHub } from "@/features/create/CreateStudioHub";
import { CardStudio } from "@/features/card-studio/CardStudio";
import * as cardRenderer from "@/features/card-studio/cardRenderer";
import { LettersStudio } from "@/features/letters/LettersStudio";
import { GoodDeedsExperience } from "@/features/deeds/GoodDeedsExperience";
import { WishListManager } from "@/features/wishlist/WishListManager";

function renderWithProviders(ui: React.ReactNode) {
  return render(
    <MotionPreferenceProvider>
      <ToastProvider>
        <AudioProvider>
          <WonderlandProgressProvider>{ui}</WonderlandProgressProvider>
        </AudioProvider>
      </ToastProvider>
    </MotionPreferenceProvider>
  );
}

describe("SnowGlobeBuilder & CreateStudioHub", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("customizes globe options, enforces 24-char plaque limit, and shakes with aria-live feedback", async () => {
    const user = userEvent.setup({ delay: null });
    renderWithProviders(<SnowGlobeBuilder />);

    await user.click(screen.getByRole("button", { name: /gingerbread house/i }));
    await user.click(screen.getByRole("button", { name: /prancing reindeer/i }));
    await user.click(screen.getByRole("button", { name: /crimson enamel/i }));
    await user.click(screen.getByRole("button", { name: /starlight gold/i }));

    const plaqueInput = screen.getByLabelText(/plaque inscription/i);
    await user.clear(plaqueInput);
    await user.type(plaqueInput, "North Pole 2026 Keepsake Extra Long");

    expect(plaqueInput).toHaveValue("North Pole 2026 Keepsake");

    const previewStage = screen.getByRole("region", {
      name: /snow globe preview/i,
    });
    expect(previewStage).toHaveAttribute("data-centerpiece", "gingerbread");
    expect(previewStage).toHaveAttribute("data-companion", "reindeer");
    expect(previewStage).toHaveAttribute("data-base", "crimson");
    expect(previewStage).toHaveAttribute("data-snow-mode", "gold");

    await user.click(screen.getByRole("button", { name: /shake snow globe/i }));
    const liveStatus = within(previewStage).getByRole("status");
    expect(liveStatus).toHaveTextContent(/shaken|swirling|snow/i);
  }, 15000);

  it("saves to ww:saved-snow-globes, loads and deletes from shelf, awards progression, and exports PNG safely in JSDOM", async () => {
    const user = userEvent.setup({ delay: null });
    renderWithProviders(<SnowGlobeBuilder />);

    await user.click(screen.getByRole("button", { name: /starlit pine/i }));
    const plaqueInput = screen.getByLabelText(/plaque inscription/i);
    await user.clear(plaqueInput);
    await user.type(plaqueInput, "Evergreen Ridge");

    await user.click(screen.getByRole("button", { name: /save to gallery/i }));

    const storedGlobes = JSON.parse(
      window.localStorage.getItem("ww:saved-snow-globes") ?? "[]"
    ) as Array<{ plaqueText: string; centerpiece: string }>;
    expect(storedGlobes).toHaveLength(1);
    expect(storedGlobes[0].plaqueText).toBe("Evergreen Ridge");
    expect(storedGlobes[0].centerpiece).toBe("pine");

    const progress = JSON.parse(
      window.localStorage.getItem("ww:explorer-progress") ?? "{}"
    ) as { xp?: number; savedGlobesCount?: number; unlockedBadges?: string[] };
    expect(progress.savedGlobesCount).toBe(1);
    expect(progress.unlockedBadges).toContain("christmas-creator");
    expect(progress.xp).toBeGreaterThanOrEqual(80);

    const shelf = screen.getByRole("region", { name: /saved snow globes/i });
    expect(within(shelf).getByText("Evergreen Ridge")).toBeInTheDocument();

    // Change builder state, then load saved preset back
    await user.click(screen.getByRole("button", { name: /santa's sleigh/i }));
    await user.clear(plaqueInput);
    await user.type(plaqueInput, "Temporary Name");

    await user.click(
      within(shelf).getByRole("button", { name: /load evergreen ridge/i })
    );
    expect(plaqueInput).toHaveValue("Evergreen Ridge");
    expect(
      screen.getByRole("region", { name: /snow globe preview/i })
    ).toHaveAttribute("data-centerpiece", "pine");

    // Export PNG without throwing in JSDOM (getContext("2d") is null)
    await user.click(screen.getByRole("button", { name: /export png/i }));
    const previewRegion = screen.getByRole("region", {
      name: /snow globe preview/i,
    });
    expect(within(previewRegion).getByRole("status")).toHaveTextContent(
      /png preview prepared|snow globe exported/i
    );

    // Delete saved globe
    await user.click(
      within(shelf).getByRole("button", { name: /delete evergreen ridge/i })
    );
    expect(
      within(shelf).queryByText("Evergreen Ridge")
    ).not.toBeInTheDocument();
  }, 15000);

  it("renders CreateStudioHub with Cozy Fireplace toggle, Music Room audio control, and companion studio links", async () => {
    const user = userEvent.setup({ delay: null });
    renderWithProviders(<CreateStudioHub />);

    expect(
      screen.getByRole("heading", { level: 1, name: /create studio/i })
    ).toBeInTheDocument();

    const fireplaceToggle = screen.getByRole("button", {
      name: /cozy fireplace/i,
    });
    expect(fireplaceToggle).toHaveAttribute("aria-pressed", "true");
    await user.click(fireplaceToggle);
    expect(fireplaceToggle).toHaveAttribute("aria-pressed", "false");

    expect(
      screen.getByRole("button", { name: /play winter audio/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /open card studio/i })
    ).toHaveAttribute("href", "/experiences/card-studio");
    expect(
      screen.getByRole("link", { name: /write to santa/i })
    ).toHaveAttribute("href", "/letters");
    expect(
      screen.getByRole("link", { name: /open wish list/i })
    ).toHaveAttribute("href", "/wish-list");
  }, 15000);

  it("wires progression XP and badges across CardStudio, LettersStudio, GoodDeedsExperience, and WishListManager", async () => {
    const user = userEvent.setup({ delay: null });

    // 1. CardStudio PNG export -> christmas-creator + card-studio-export (+25 XP)
    const exportSpy = vi
      .spyOn(cardRenderer, "exportCardPng")
      .mockResolvedValue(new Blob(["png"], { type: "image/png" }));
    const createUrlSpy = vi
      .spyOn(URL, "createObjectURL")
      .mockReturnValue("blob:mock-card");
    const revokeSpy = vi
      .spyOn(URL, "revokeObjectURL")
      .mockImplementation(() => {});
    const anchorClickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {});

    const cardRender = renderWithProviders(<CardStudio />);
    await user.click(screen.getByRole("button", { name: /download png/i }));
    await waitFor(() => expect(exportSpy).toHaveBeenCalledTimes(1));
    cardRender.unmount();

    exportSpy.mockRestore();
    createUrlSpy.mockRestore();
    revokeSpy.mockRestore();
    anchorClickSpy.mockRestore();

    // 2. LettersStudio -> write-letter (+20 XP)
    const lettersRender = renderWithProviders(<LettersStudio />);
    await user.type(screen.getByLabelText(/your name or nickname/i), "Elena");
    await user.type(
      screen.getByLabelText(/letter message/i),
      "Thank you for a peaceful winter season."
    );
    await user.click(
      screen.getByRole("button", { name: /save & seal keepsake letter/i })
    );
    lettersRender.unmount();

    // 3. GoodDeedsExperience -> log-good-deed (+15 XP)
    const deedsRender = renderWithProviders(<GoodDeedsExperience />);
    const didButtons = screen.getAllByRole("button", { name: "I Did This" });
    await user.click(didButtons[0]);
    deedsRender.unmount();

    // 4. WishListManager -> add-wish-item (+15 XP)
    const wishRender = renderWithProviders(<WishListManager />);
    await user.click(screen.getAllByRole("button", { name: /add a wish/i })[0]);
    const dialog = screen.getByRole("dialog");
    await user.type(within(dialog).getByLabelText(/wish name/i), "Cedar Flute");
    await user.click(within(dialog).getByRole("button", { name: /save wish/i }));
    wishRender.unmount();

    const progress = JSON.parse(
      window.localStorage.getItem("ww:explorer-progress") ?? "{}"
    ) as {
      xp?: number;
      completedActivities?: string[];
      unlockedBadges?: string[];
    };
    expect(progress.unlockedBadges).toContain("christmas-creator");
    expect(progress.completedActivities).toEqual(
      expect.arrayContaining([
        "card-studio-export",
        "write-letter",
        "log-good-deed",
        "add-wish-item",
      ])
    );
    // 40 (christmas-creator) + 25 + 20 + 15 + 15 = 115 XP
    expect(progress.xp).toBeGreaterThanOrEqual(115);
  }, 15000);

  it("renderSnowGlobeToCanvas passes maxWidth to fillText for plaque inscription", () => {
    const fillText = vi.fn();
    const mockCtx = {
      save: vi.fn(),
      restore: vi.fn(),
      translate: vi.fn(),
      scale: vi.fn(),
      beginPath: vi.fn(),
      closePath: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      quadraticCurveTo: vi.fn(),
      arc: vi.fn(),
      ellipse: vi.fn(),
      clip: vi.fn(),
      fill: vi.fn(),
      stroke: vi.fn(),
      fillRect: vi.fn(),
      strokeRect: vi.fn(),
      fillText,
      createLinearGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
      fillStyle: "",
      strokeStyle: "",
      lineWidth: 1,
      lineCap: "butt",
      globalAlpha: 1,
      font: "",
      textAlign: "left",
      textBaseline: "alphabetic",
    } as unknown as CanvasRenderingContext2D;

    const canvas = document.createElement("canvas");
    vi.spyOn(canvas, "getContext").mockReturnValue(mockCtx);

    const plaqueText = "WWWWWWWWWWWWWWWWWWWWWWWW";
    const rendered = renderSnowGlobeToCanvas(
      canvas,
      { ...DEFAULT_SNOW_GLOBE_CONFIG, plaqueText },
      { size: 960 }
    );

    expect(rendered).toBe(true);
    const plaqueCall = fillText.mock.calls.find(
      (call) => call[0] === plaqueText
    );
    expect(plaqueCall).toBeDefined();
    expect(typeof plaqueCall?.[3]).toBe("number");
    expect(plaqueCall?.[3]).toBeGreaterThan(0);
    expect(plaqueCall?.[3]).toBeLessThan(960);
  });

  it("clears swirl pointer state on pointerLeave and restarts rAF on pointerMove after burst decay", () => {
    const mockCtx = {
      save: vi.fn(),
      restore: vi.fn(),
      translate: vi.fn(),
      scale: vi.fn(),
      beginPath: vi.fn(),
      closePath: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      quadraticCurveTo: vi.fn(),
      arc: vi.fn(),
      ellipse: vi.fn(),
      clip: vi.fn(),
      fill: vi.fn(),
      stroke: vi.fn(),
      fillRect: vi.fn(),
      strokeRect: vi.fn(),
      fillText: vi.fn(),
      createLinearGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
    } as unknown as CanvasRenderingContext2D;

    const getContextSpy = vi
      .spyOn(HTMLCanvasElement.prototype, "getContext")
      .mockReturnValue(mockCtx);

    let nextId = 1;
    const rafCallbacks = new Map<number, (time: number) => void>();
    const rafSpy = vi
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation((cb) => {
        const id = nextId++;
        rafCallbacks.set(id, cb);
        return id;
      });
    const cancelRafSpy = vi
      .spyOn(window, "cancelAnimationFrame")
      .mockImplementation((id) => {
        rafCallbacks.delete(id);
      });

    renderWithProviders(<SnowGlobeBuilder />);
    const canvas = screen.getByLabelText(/snow globe preview featuring/i);
    const stage = canvas.parentElement!;

    // Pointer down starts swirl animation loop
    fireEvent.pointerDown(stage);
    expect(rafSpy).toHaveBeenCalled();

    // Simulate ~3 seconds of frames until burst decays and raf loop stops
    let time = performance.now();
    for (let i = 0; i < 80 && rafCallbacks.size > 0; i += 1) {
      const firstEntry = rafCallbacks.entries().next().value as
        | [number, (time: number) => void]
        | undefined;
      if (!firstEntry) break;
      rafCallbacks.delete(firstEntry[0]);
      time += 50;
      firstEntry[1](time);
    }
    expect(rafCallbacks.size).toBe(0);

    const callsBeforeDrag = rafSpy.mock.calls.length;
    // Dragging while pointer is still down restarts rAF loop
    fireEvent.pointerMove(stage);
    expect(rafSpy.mock.calls.length).toBeGreaterThan(callsBeforeDrag);

    // Drain rAF loop again
    for (let i = 0; i < 80 && rafCallbacks.size > 0; i += 1) {
      const firstEntry = rafCallbacks.entries().next().value as
        | [number, (time: number) => void]
        | undefined;
      if (!firstEntry) break;
      rafCallbacks.delete(firstEntry[0]);
      time += 50;
      firstEntry[1](time);
    }
    expect(rafCallbacks.size).toBe(0);

    // Leaving stage clears pointerDown so subsequent pointerMove does not restart rAF
    fireEvent.pointerLeave(stage);
    const callsAfterLeave = rafSpy.mock.calls.length;
    fireEvent.pointerMove(stage);
    expect(rafSpy.mock.calls.length).toBe(callsAfterLeave);

    getContextSpy.mockRestore();
    rafSpy.mockRestore();
    cancelRafSpy.mockRestore();
  });
});
