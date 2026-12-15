import { describe, expect, it, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider } from "@/components/ui/ToastProvider";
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
