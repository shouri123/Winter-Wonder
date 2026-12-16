import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { AudioProvider } from "@/features/audio/AudioProvider";
import { MotionPreferenceProvider } from "@/lib/preferences";
import { WonderlandProgressProvider } from "@/features/progress/WonderlandProgressProvider";
import { SnowGlobeBuilder } from "@/features/snow-globe/SnowGlobeBuilder";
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
    const user = userEvent.setup();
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
  });

  it("saves to ww:saved-snow-globes, loads and deletes from shelf, awards progression, and exports PNG safely in JSDOM", async () => {
    const user = userEvent.setup();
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
  });

  it("renders CreateStudioHub with Cozy Fireplace toggle, Music Room audio control, and companion studio links", async () => {
    const user = userEvent.setup();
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
  });

  it("wires progression XP and badges across CardStudio, LettersStudio, GoodDeedsExperience, and WishListManager", async () => {
    const user = userEvent.setup();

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
  });
});
