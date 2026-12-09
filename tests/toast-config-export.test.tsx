import { act, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ts from "typescript";
import { CodeExportPanel } from "@/components/toast-builder/code-export-panel";
import { DEFAULT_TOAST_CONFIG } from "@/constants/toast";
import { generateToastConfig } from "@/lib/toast/code-export";
import { useCopyCode } from "@/hooks/use-copy-code";

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("configuration export", () => {
  it("exports only public fields and safely preserves special characters", () => {
    const config = { ...DEFAULT_TOAST_CONFIG, title: '"quotes" `ticks` ${code} </script>',
      message: "Line 1\nLine 2\\ 🎉", $id: "private", _internal: true };
    const code = generateToastConfig(config);
    expect(code).toBe(generateToastConfig(config));
    const json = code.replace("export const toastConfig = ", "").replace(" as const;\n", "");
    expect(JSON.parse(json)).toEqual({ ...DEFAULT_TOAST_CONFIG, title: config.title, message: config.message });
    expect(code).not.toContain("private");
    expect(code).not.toContain("_internal");
    expect(code).not.toContain("import ");
    const output = ts.transpileModule(code, { reportDiagnostics: true,
      compilerOptions: { strict: true, module: ts.ModuleKind.ESNext } });
    expect(output.diagnostics).toEqual([]);
  });

  it("shows only configuration, updates immediately, and copies it", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    const { rerender } = render(<CodeExportPanel config={DEFAULT_TOAST_CONFIG} />);
    expect(screen.queryByRole("tab")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Copy bundle" })).not.toBeInTheDocument();
    rerender(<CodeExportPanel config={{ ...DEFAULT_TOAST_CONFIG, title: "Updated" }} />);
    expect(screen.getByLabelText("toast.config.ts source")).toHaveTextContent("Updated");
    fireEvent.click(screen.getByRole("button", { name: "Copy configuration" }));
    expect(await screen.findByText("toast.config.ts copied!")).toBeVisible();
    expect(writeText).toHaveBeenCalledWith(generateToastConfig({ ...DEFAULT_TOAST_CONFIG, title: "Updated" }));
  });

  it("reports clipboard failure and keeps the source selectable", async () => {
    vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) } });
    render(<CodeExportPanel config={DEFAULT_TOAST_CONFIG} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy configuration" }));
    expect(await screen.findByText(/Could not copy/)).toBeVisible();
    expect(screen.getByLabelText("toast.config.ts source")).toHaveAttribute("tabindex", "0");
  });

  it("clears success feedback after two seconds and cleans up on unmount", async () => {
    vi.useFakeTimers();
    vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } });
    const { result, unmount } = renderHook(useCopyCode);
    await act(async () => result.current.copy("code", "File"));
    expect(result.current.feedback).toBe("File copied!");
    act(() => vi.advanceTimersByTime(2000));
    expect(result.current.feedback).toBeNull();
    await act(async () => result.current.copy("code", "File"));
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
