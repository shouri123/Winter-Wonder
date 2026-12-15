import { describe, expect, it, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { BentoHighlightsSection } from "@/components/sections/BentoHighlightsSection";
import { AlmanacSection } from "@/components/sections/AlmanacSection";
import { MemoriesWall } from "@/features/memories/MemoriesWall";
import { TRADITIONS } from "@/data/traditions";
import { INITIAL_MEMORIES } from "@/data/memories";
import { FIELD_STORIES } from "@/data/stories";
import { REINDEER_CREW } from "@/data/reindeer";
import { RECIPES } from "@/data/recipes";
import { GALLERY_ITEMS } from "@/data/gallery";

describe("Bento row, Almanac traditions, and Shared Memories Wall", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("increments Good Deeds Tracker and persists count in localStorage", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <BentoHighlightsSection onOpenWishModal={() => {}} />
      </ToastProvider>
    );

    expect(screen.getByTestId("deed-count")).toHaveTextContent("12");
    await user.click(screen.getByRole("button", { name: /log a good deed/i }));

    expect(screen.getByTestId("deed-count")).toHaveTextContent("13");
    expect(window.localStorage.getItem("ww:good-deeds")).toBe("13");
  });

  it("switches Global Traditions Storybook tabs and verifies Almanac fact check", async () => {
    const user = userEvent.setup();
    render(
      <AlmanacSection
        traditions={TRADITIONS}
        stories={FIELD_STORIES}
        reindeer={REINDEER_CREW}
        recipes={RECIPES}
        gallery={GALLERY_ITEMS}
      />
    );

    await user.click(screen.getByRole("tab", { name: /iceland/i }));
    expect(
      screen.getByRole("heading", { name: /jolabokaflod/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Jolabokaflod" }));
    expect(
      screen.getByText(/Correct! Jolabokaflod means Christmas Book Flood\./i)
    ).toBeInTheDocument();
  });

  it("posts a new seasonal memory locally and labels it Saved on this device", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <MemoriesWall initialMemories={INITIAL_MEMORIES} />
      </ToastProvider>
    );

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
  });
});
