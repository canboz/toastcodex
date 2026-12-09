import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ToastBuilder } from "@/components/toast-builder/toast-builder";

afterEach(() => { vi.unstubAllGlobals(); localStorage.clear(); });

describe("complete builder workflow", () => {
  it("configures, saves, reloads, previews a snapshot, and copies configuration", async () => {
    localStorage.clear();
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    const view = render(<ToastBuilder />);
    await waitFor(() => expect(screen.getByLabelText("Preset name")).toBeEnabled());
    fireEvent.click(screen.getByRole("radio", { name: "Info" }));
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "Release ready" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "First line\nSecond line" } });
    fireEvent.click(screen.getByRole("checkbox", { name: "Persistent (no auto-dismiss)" }));
    fireEvent.click(screen.getByRole("radio", { name: "Bottom Left" }));
    fireEvent.click(screen.getByRole("radio", { name: "Fade" }));
    fireEvent.change(screen.getByLabelText("Preset name"), { target: { value: "Release" } });
    fireEvent.click(screen.getByRole("button", { name: "Save preset" }));
    await waitFor(() => expect(localStorage.getItem("toast-presets")).toContain("Release ready"));
    view.unmount();

    render(<ToastBuilder />);
    fireEvent.click(await screen.findByRole("button", { name: "Apply preset Release" }));
    fireEvent.click(screen.getByRole("button", { name: "Show Notification" }));
    const viewport = screen.getByRole("region", { name: "Triggered notifications" });
    const notification = within(viewport).getByText("Release ready");
    expect(notification.closest("[data-position]")).toHaveAttribute("data-position", "bottom-left");
    expect(notification.closest("[data-animation]")).toHaveAttribute("data-animation", "fade");
    expect(viewport).toHaveAttribute("tabindex", "0");
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "Next design" } });
    expect(notification).toHaveTextContent("Release ready");
    expect(screen.getByLabelText("toast.config.ts source")).toHaveTextContent("Next design");
    fireEvent.click(screen.getByRole("button", { name: "Copy configuration" }));
    expect(await screen.findByText("toast.config.ts copied!")).toBeVisible();
    const configuration = JSON.parse(writeText.mock.calls[0][0]
      .replace("export const toastConfig = ", "").replace(" as const;\n", ""));
    expect(configuration).toMatchObject({ title: "Next design", durationMs: 0, type: "info", position: "bottom-left", animation: "fade" });
    expect(screen.queryByRole("button", { name: "Copy bundle" })).not.toBeInTheDocument();

    fireEvent.click(within(viewport).getByRole("button", { name: "Dismiss notification" }));
    expect(screen.getByRole("button", { name: "Show Notification" })).toHaveFocus();
    fireEvent.click(screen.getByRole("button", { name: "Clear notifications" }));
    expect(viewport.querySelector(".toast-entry")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Delete preset Release" }));
    expect(screen.getByLabelText("Preset name")).toHaveFocus();
    expect(screen.getByLabelText("Title")).toHaveValue("Next design");
  }, 15000);
});
