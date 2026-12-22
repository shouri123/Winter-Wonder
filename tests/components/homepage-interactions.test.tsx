import { describe, expect, it, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { GalleryCarousel } from "@/features/gallery/GalleryCarousel";
import { HolidayQuiz } from "@/features/quiz/HolidayQuiz";
import { WishLetter } from "@/features/wishes/WishLetter";
import { HolidayPicks } from "@/features/picks/HolidayPicks";
import { HearthKitchenSection } from "@/features/recipes/HearthKitchenSection";
import { HomeExperience } from "@/components/sections/HomeExperience";
import { GALLERY_ITEMS } from "@/data/gallery";
import { HOLIDAY_PICKS } from "@/data/picks";
import { RECIPES } from "@/data/recipes";

describe("homepage interactive features", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("supports keyboard and button navigation in GalleryCarousel", async () => {
    const user = userEvent.setup();
    render(<GalleryCarousel items={GALLERY_ITEMS} />);

    expect(
      screen.getAllByText(GALLERY_ITEMS[0].title).length
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/1\s*\/\s*4/i)).toBeInTheDocument();

    const nextBtn = screen.getByRole("button", { name: /next image/i });
    await user.click(nextBtn);
    expect(screen.getByText(/2\s*\/\s*4/i)).toBeInTheDocument();

    const region = screen.getByRole("region", { name: /winter atlas gallery/i });
    region.focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByText(/3\s*\/\s*4/i)).toBeInTheDocument();
  });

  it("deterministically resolves HolidayQuiz and persists selection locally", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <HolidayQuiz />
      </ToastProvider>
    );

    const hearthOption = screen.getByRole("button", { name: /by the fire/i });
    await user.click(hearthOption);

    expect(screen.getByText(/the hearth keeper/i)).toBeInTheDocument();
    expect(window.localStorage.getItem("ww:quiz-result")).toContain("cozy");
  });

  it("saves WishLetter locally with honest device-only confirmation", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <WishLetter />
      </ToastProvider>
    );

    const input = screen.getByLabelText(/your winter wish/i);
    await user.type(input, "Quiet snow on Christmas morning");
    await user.click(screen.getByRole("button", { name: /save wish locally/i }));

    expect(
      screen.getAllByText(/saved on this device/i).length
    ).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText(/order placed/i)).not.toBeInTheDocument();
    expect(window.localStorage.getItem("ww:wish-draft")).toContain(
      "Quiet snow on Christmas morning"
    );
  });

  it("saves HolidayPicks as inspiration without fake checkout claims", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <HolidayPicks picks={HOLIDAY_PICKS} />
      </ToastProvider>
    );

    const saveButtons = screen.getAllByRole("button", {
      name: /save inspiration/i,
    });
    await user.click(saveButtons[0]);

    expect(
      screen.getByText(/^1 saved on this device$/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /proceed to checkout/i })
    ).not.toBeInTheDocument();
  });

  it("opens and closes RecipeDialog via Escape with accessible ingredients inside HearthKitchenSection", async () => {
    const user = userEvent.setup();
    render(<HearthKitchenSection recipes={RECIPES} />);

    const openButtons = screen.getAllByRole("button", { name: /open recipe/i });
    await user.click(openButtons[0]);

    const dialog = screen.getByRole("dialog", {
      name: /spiced gingerbread latte/i,
    });
    expect(within(dialog).getByText(/ingredients/i)).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(
      screen.queryByRole("dialog", { name: /spiced gingerbread latte/i })
    ).not.toBeInTheDocument();
  });

  it("renders Stitch-styled homepage sections and syncs Do a Good Deed with stats banner", async () => {
    const user = userEvent.setup({ delay: null });
    const { container } = render(
      <ToastProvider>
        <HomeExperience />
      </ToastProvider>
    );

    expect(container.querySelector("#home")).toBeInTheDocument();
    expect(container.querySelector("#featured-cards")).toBeInTheDocument();
    expect(container.querySelector("#magic-strip")).toBeInTheDocument();
    expect(container.querySelector("#split-features")).toBeInTheDocument();
    expect(container.querySelector("#stats-banner")).toBeInTheDocument();

    // Displaced features live on their dedicated routes, not on the homepage
    expect(container.querySelector("#arcade")).toBeNull();
    expect(container.querySelector("#almanac")).toBeNull();
    expect(container.querySelector("#memories")).toBeNull();

    // Do a Good Deed updates local count in SplitFeaturesSection and StatsBannerSection in lockstep
    expect(screen.getByTestId("stats-deed-count")).toHaveTextContent("12");
    await user.click(screen.getByRole("button", { name: /do a good deed/i }));
    expect(screen.getByTestId("stats-deed-count")).toHaveTextContent("13");
    expect(window.localStorage.getItem("ww:good-deeds")).toBe("13");
  });
});
