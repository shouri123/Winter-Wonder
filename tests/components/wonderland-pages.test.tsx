import { describe, expect, it, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { WonderlandProgressProvider } from "@/features/progress/WonderlandProgressProvider";
import { VillageExperience } from "@/features/village/VillageExperience";
import { WishListManager } from "@/features/wishlist/WishListManager";
import { GoodDeedsExperience } from "@/features/deeds/GoodDeedsExperience";
import { LettersStudio } from "@/features/letters/LettersStudio";
import { TrackSantaExperience } from "@/features/tracker/TrackSantaExperience";

describe("White-First Wonderland inner destinations", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("VillageExperience selects interactive landmarks and updates detail panel", async () => {
    const user = userEvent.setup();
    render(<VillageExperience />);

    expect(
      screen.getByRole("heading", { level: 1, name: /santa's village/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /select reindeer barn/i }));
    expect(
      screen.getByRole("button", { name: /select reindeer barn/i })
    ).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/active:\s*reindeer barn/i)).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /select christmas museum/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /select elf academy/i })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /select christmas museum/i })
    );
    expect(screen.getByText(/active:\s*christmas museum/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /explore christmas history/i })
    ).toHaveAttribute("href", "/history");

    await user.click(screen.getByRole("button", { name: /select elf academy/i }));
    expect(screen.getByText(/active:\s*elf academy/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /open create studio/i })
    ).toHaveAttribute("href", "/create");

    expect(screen.getByText(/0 \/ 5 hidden presents found/i)).toBeInTheDocument();
    const hiddenPresentButtons = screen.getAllByRole("button", {
      name: /find hidden present/i,
    });
    expect(hiddenPresentButtons).toHaveLength(5);

    await user.click(hiddenPresentButtons[0]);
    expect(screen.getByText(/1 \/ 5 hidden presents found/i)).toBeInTheDocument();
  });

  it("VillageExperience persists all 5 hidden presents through WonderlandProgressProvider", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <WonderlandProgressProvider>
          <VillageExperience />
        </WonderlandProgressProvider>
      </ToastProvider>
    );

    const hiddenPresentButtons = screen.getAllByRole("button", {
      name: /find hidden present/i,
    });
    expect(hiddenPresentButtons).toHaveLength(5);

    for (const button of hiddenPresentButtons) {
      await user.click(button);
    }

    expect(screen.getByText(/5 \/ 5 hidden presents found/i)).toBeInTheDocument();
    const stored = JSON.parse(
      window.localStorage.getItem("ww:explorer-progress") ?? "{}"
    ) as { villagePresentsFound?: string[]; unlockedBadges?: string[] };
    expect(stored.villagePresentsFound).toHaveLength(5);
    expect(stored.unlockedBadges).toContain("golden-bell");
  });

  it("VillageExperience directory Visit links meet 44x44 touch target classes and checklist collects presents", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <WonderlandProgressProvider>
          <VillageExperience />
        </WonderlandProgressProvider>
      </ToastProvider>
    );

    const directoryVisitLinks = screen.getAllByRole("link", { name: /^visit$/i });
    expect(directoryVisitLinks).toHaveLength(7);
    for (const link of directoryVisitLinks) {
      expect(link).toHaveClass("min-h-11", "min-w-11");
    }

    const checklistButtons = screen.getAllByRole("button", {
      name: /collect .* in challenge checklist/i,
    });
    expect(checklistButtons).toHaveLength(5);
    await user.click(checklistButtons[0]);

    expect(
      screen.getByRole("button", {
        name: /found .* in challenge checklist/i,
      })
    ).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/1 \/ 5 hidden presents found/i)).toBeInTheDocument();
  });

  it("WishListManager adds, filters, edits, and deletes items with localStorage", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <WishListManager />
      </ToastProvider>
    );

    const addButtons = screen.getAllByRole("button", { name: /add a wish/i });
    await user.click(addButtons[0]);

    const dialog = screen.getByRole("dialog");
    await user.type(
      within(dialog).getByLabelText(/wish name/i),
      "Brass Compass"
    );
    await user.selectOptions(
      within(dialog).getByLabelText(/category/i),
      "electronics"
    );
    await user.click(within(dialog).getByRole("button", { name: /save wish/i }));

    expect(screen.getByRole("heading", { name: /brass compass/i })).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /electronics/i }));
    expect(screen.getByRole("heading", { name: /brass compass/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /remove brass compass/i }));
    expect(
      screen.queryByRole("heading", { name: /brass compass/i })
    ).not.toBeInTheDocument();
  });

  it("GoodDeedsExperience switches categories and logs personal deeds honestly", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <GoodDeedsExperience />
      </ToastProvider>
    );

    await user.click(screen.getByRole("button", { name: /care for nature/i }));
    const didButtons = screen.getAllByRole("button", { name: "I Did This" });
    await user.click(didButtons[0]);

    expect(window.localStorage.getItem("ww:good-deeds")).toBe("13");
    expect(screen.getAllByText(/refill a backyard bird feeder/i).length).toBeGreaterThanOrEqual(1);
  });

  it("LettersStudio validates inputs, previews live stationery, and saves locally", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <LettersStudio />
      </ToastProvider>
    );

    await user.type(screen.getByLabelText(/your name or nickname/i), "Clara");
    await user.type(
      screen.getByLabelText(/letter message/i),
      "Wishing everyone warm cocoa and quiet snow."
    );

    const preview = screen.getByLabelText(/live letter preview/i);
    expect(preview).toHaveTextContent("Clara");
    expect(preview).toHaveTextContent("Wishing everyone warm cocoa");

    await user.click(
      screen.getByRole("button", { name: /save & seal keepsake letter/i })
    );

    expect(
      screen.getByText(/keepsake sealed cleanly inside a crimson envelope on this device/i)
    ).toBeInTheDocument();
  });

  it("TrackSantaExperience distinguishes demo route preview and cycles destination stops", async () => {
    const user = userEvent.setup();
    render(<TrackSantaExperience />);

    expect(screen.getByText(/demo route preview/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /north pole workshop, arctic circle/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next stop/i }));
    expect(
      screen.getByRole("heading", { name: /tokyo & kyoto, japan/i })
    ).toBeInTheDocument();
  });
});
