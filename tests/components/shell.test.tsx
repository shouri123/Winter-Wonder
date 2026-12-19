import { describe, expect, it, vi, beforeEach } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppShell } from "@/components/layout/AppShell";
import { Dialog } from "@/components/ui/Dialog";
import { NAV_LINKS } from "@/components/layout/navLinks";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("global shell, navigation, audio, and dialog accessibility", () => {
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

  it("exposes identical navigation destinations on desktop and mobile drawer", async () => {
    const user = userEvent.setup();
    render(
      <AppShell>
        <div>Page body</div>
      </AppShell>
    );

    const desktopNav = screen.getByRole("navigation", { name: /primary/i });
    for (const item of NAV_LINKS) {
      expect(
        desktopNav.querySelector(`a[href="${item.href}"]`)
      ).not.toBeNull();
    }

    const menuTrigger = screen.getByRole("button", {
      name: /open navigation menu/i,
    });
    expect(menuTrigger).toHaveAttribute("aria-expanded", "false");

    await user.click(menuTrigger);
    expect(menuTrigger).toHaveAttribute("aria-expanded", "true");

    const mobileDialog = screen.getByRole("dialog", { name: /navigation/i });
    for (const item of NAV_LINKS) {
      expect(
        mobileDialog.querySelector(`a[href="${item.href}"]`)
      ).not.toBeNull();
    }

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(menuTrigger).toHaveAttribute("aria-expanded", "false");
    });
    expect(document.activeElement).toBe(menuTrigger);
  });

  it("keeps audio off by default and announces error gracefully if playback fails", async () => {
    const user = userEvent.setup();
    const playSpy = vi
      .spyOn(HTMLMediaElement.prototype, "play")
      .mockRejectedValue(new Error("Audio blocked"));

    render(
      <AppShell>
        <div>Page body</div>
      </AppShell>
    );

    const audioBtn = screen.getByRole("button", {
      name: /play winter audio/i,
    });
    expect(audioBtn).toHaveAttribute("aria-pressed", "false");
    expect(playSpy).not.toHaveBeenCalled();

    await user.click(audioBtn);

    await waitFor(() => {
      expect(audioBtn).toHaveAttribute("aria-pressed", "false");
    });
    expect(screen.getByText(/audio unavailable/i)).toBeInTheDocument();
    playSpy.mockRestore();
  });

  it("opens Dialog, traps focus context, closes on Escape, and restores opener focus", async () => {
    const user = userEvent.setup();

    function DialogHarness() {
      const [open, setOpen] = React.useState(false);
      return (
        <div>
          <button type="button" onClick={() => setOpen(true)}>
            Open recipe
          </button>
          <Dialog
            open={open}
            onClose={() => setOpen(false)}
            title="Gingerbread Latte"
            description="Spiced espresso recipe"
          >
            <p>Ingredients list</p>
          </Dialog>
        </div>
      );
    }

    const React = await import("react");
    render(<DialogHarness />);

    const trigger = screen.getByRole("button", { name: /open recipe/i });
    trigger.focus();
    await user.click(trigger);

    const dialog = screen.getByRole("dialog", { name: /gingerbread latte/i });
    expect(dialog).toBeInTheDocument();

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: /gingerbread latte/i })
      ).not.toBeInTheDocument();
    });
    expect(document.activeElement).toBe(trigger);
  });

  it("renders SiteHeader transparent at top of home route and solid when scrolled", () => {
    render(
      <AppShell>
        <div>Page body</div>
      </AppShell>
    );

    const header = screen.getByRole("banner");
    expect(header).toHaveAttribute("data-transparent", "true");

    act(() => {
      Object.defineProperty(window, "scrollY", {
        writable: true,
        configurable: true,
        value: 80,
      });
      fireEvent.scroll(window);
    });

    expect(header).toHaveAttribute("data-transparent", "false");

    Object.defineProperty(window, "scrollY", {
      writable: true,
      configurable: true,
      value: 0,
    });
  });

  it("exposes the 7 Wonderland nav links, keepsake links in SiteFooter, and floating Christmas Radio player", async () => {
    const user = userEvent.setup();
    expect(NAV_LINKS).toEqual([
      { label: "Home", href: "/" },
      { label: "Santa's Village", href: "/village" },
      { label: "Arcade", href: "/arcade" },
      { label: "History", href: "/history" },
      { label: "World", href: "/around-the-world" },
      { label: "Create", href: "/create" },
      { label: "Journey", href: "/journey" },
    ]);

    render(
      <AppShell>
        <div>Page body</div>
      </AppShell>
    );

    const footer = screen.getByRole("contentinfo");
    for (const href of [
      "/wish-list",
      "/good-deeds",
      "/letters",
      "/track-santa",
      "/experiences/card-studio",
      "/about",
    ]) {
      expect(footer.querySelector(`a[href="${href}"]`)).not.toBeNull();
    }

    const floatingRadio = screen.getByRole("complementary", {
      name: /christmas magic radio player/i,
    });
    const radioBtn = screen.getByRole("button", {
      name: /play christmas magic radio/i,
    });
    expect(floatingRadio).toContainElement(radioBtn);
    expect(radioBtn).toHaveAttribute("aria-pressed", "false");

    await user.click(
      screen.getByRole("button", { name: /expand christmas magic radio player/i })
    );
    expect(screen.getByText(/christmas radio/i)).toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: /minimize christmas magic radio player/i })
    );
    expect(
      screen.getByRole("button", { name: /expand christmas magic radio player/i })
    ).toBeInTheDocument();
  });
});
