import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { CardStudio } from "@/features/card-studio/CardStudio";
import * as renderer from "@/features/card-studio/cardRenderer";

describe("CardStudio interactive flow", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("updates live preview when editing fields and switching templates", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <CardStudio />
      </ToastProvider>
    );

    const recipientInput = screen.getByLabelText(/recipient/i);
    await user.clear(recipientInput);
    await user.type(recipientInput, "Aurelia");

    const messageInput = screen.getByLabelText(/message/i);
    await user.clear(messageInput);
    await user.type(messageInput, "Lanterns lit in the snow.");

    const preview = screen.getByRole("region", { name: /card preview/i });
    expect(preview).toHaveTextContent("Aurelia");
    expect(preview).toHaveTextContent("Lanterns lit in the snow.");

    await user.click(screen.getByRole("button", { name: /hearthlight paper/i }));
    expect(preview).toHaveAttribute("data-template", "hearthlight-paper");
  });

  it("downloads PNG and displays honest device-only confirmation", async () => {
    const user = userEvent.setup();
    const exportSpy = vi
      .spyOn(renderer, "exportCardPng")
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

    render(
      <ToastProvider>
        <CardStudio />
      </ToastProvider>
    );

    await user.click(screen.getByRole("button", { name: /download png/i }));

    await waitFor(() => {
      expect(exportSpy).toHaveBeenCalledTimes(1);
    });
    expect(
      screen.getAllByText(/card downloaded to your device/i).length
    ).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText(/email sent/i)).not.toBeInTheDocument();

    exportSpy.mockRestore();
    createUrlSpy.mockRestore();
    revokeSpy.mockRestore();
    anchorClickSpy.mockRestore();
  });
});
