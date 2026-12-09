import { StrictMode } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ToastBuilder } from "@/components/toast-builder/toast-builder";
import { DEFAULT_TOAST_CONFIG } from "@/constants/toast";
import { parsePresets } from "@/lib/toast/preset-storage";

const preset = { id: "existing", name: "Saved design", createdAt: "2026-12-09T12:00:00Z", config: { ...DEFAULT_TOAST_CONFIG, title: "Saved title", durationMs: 0 } };

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("preset storage", () => {
  it("converts reference presets and strips nonpublic configuration fields", () => {
    const { durationMs, ...config } = preset.config;
    const result = parsePresets(JSON.stringify([{ ...preset, config: { ...config, duration: durationMs, $internal: true } }]));
    expect(result.presets).toEqual([preset]);
    expect(result.warning).toBeNull();
  });

  it("keeps valid entries and rejects invalid or duplicate entries", () => {
    const result = parsePresets(JSON.stringify([preset, null, { ...preset, id: "bad", config: {} }, preset]));
    expect(result.presets).toEqual([preset]);
    expect(result.warning).toMatch(/skipped/);
    expect(parsePresets("{").warning).not.toBeNull();
    expect(parsePresets("{}").warning).not.toBeNull();
    expect(parsePresets(null)).toEqual({ presets: [], warning: null });
  });

  it("hydrates without overwriting storage, including Strict Mode", async () => {
    localStorage.setItem("toast-presets", JSON.stringify([preset]));
    const write = vi.spyOn(Storage.prototype, "setItem");
    render(<StrictMode><ToastBuilder /></StrictMode>);
    expect(await screen.findByRole("button", { name: "Apply preset Saved design" })).toBeVisible();
    expect(write).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Apply preset Saved design" }));
    expect(screen.getByLabelText("Title")).toHaveValue("Saved title");
    expect(screen.getByRole("checkbox", { name: "Persistent (no auto-dismiss)" })).toBeChecked();
    expect(screen.getByLabelText("Background", { exact: true })).toHaveValue(preset.config.backgroundColor);
  });

  it("saves trimmed snapshots by form submission and survives remount", async () => {
    const { unmount } = render(<ToastBuilder />);
    const name = await screen.findByLabelText("Preset name");
    await waitFor(() => expect(name).toBeEnabled());
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "My title" } });
    fireEvent.change(name, { target: { value: "  Favorite  " } });
    fireEvent.submit(name.closest("form")!);
    expect(await screen.findByRole("button", { name: "Apply preset Favorite" })).toBeVisible();
    await waitFor(() => expect(JSON.parse(localStorage.getItem("toast-presets")!)[0].config.title).toBe("My title"));
    expect(name).toHaveValue("");
    unmount();
    render(<ToastBuilder />);
    fireEvent.click(await screen.findByRole("button", { name: "Apply preset Favorite" }));
    expect(screen.getByLabelText("Title")).toHaveValue("My title");
  });

  it("rejects blank names and deletes without applying the preset", async () => {
    localStorage.setItem("toast-presets", JSON.stringify([preset]));
    render(<ToastBuilder />);
    const remove = await screen.findByRole("button", { name: "Delete preset Saved design" });
    fireEvent.click(screen.getByRole("button", { name: "Save preset" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a preset name.");
    fireEvent.click(remove);
    expect(screen.getByLabelText("Title")).toHaveValue("Success!");
    expect(screen.getByText("No presets saved yet.")).toBeVisible();
    await waitFor(() => expect(localStorage.getItem("toast-presets")).toBe("[]"));
  });

  it("does not silently replace corrupt stored data on hydration", async () => {
    localStorage.setItem("toast-presets", "not json");
    render(<ToastBuilder />);
    expect(await screen.findByText(/Saved presets could not be read/)).toBeVisible();
    expect(localStorage.getItem("toast-presets")).toBe("not json");
  });

  it("keeps presets usable in memory when reads and writes are denied", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("denied"); });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("quota"); });
    render(<ToastBuilder />);
    expect(await screen.findByText(/Browser storage is unavailable/)).toBeVisible();
    fireEvent.change(screen.getByLabelText("Preset name"), { target: { value: "In memory" } });
    fireEvent.click(screen.getByRole("button", { name: "Save preset" }));
    expect(await screen.findByRole("button", { name: "Apply preset In memory" })).toBeVisible();
    expect(await screen.findByText(/Your changes could not be saved/)).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Apply preset In memory" }));
    expect(screen.getByLabelText("Title")).toHaveValue("Success!");
  });
});
