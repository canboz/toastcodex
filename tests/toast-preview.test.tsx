import { StrictMode, type ReactNode } from "react";
import { act, fireEvent, render, renderHook, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useToastPreview } from "@/hooks/use-toast-preview";
import { DEFAULT_TOAST_CONFIG } from "@/constants/toast";
import { ToastBuilder } from "@/components/toast-builder/toast-builder";

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("triggered toast lifecycle", () => {
  it("takes independent snapshots with unique IDs even for rapid triggers", () => {
    const { result } = renderHook(useToastPreview);
    const config = { ...DEFAULT_TOAST_CONFIG };
    act(() => { result.current.showToast(config); result.current.showToast(config); });
    config.title = "Edited";
    expect(new Set(result.current.toasts.map((toast) => toast.id)).size).toBe(2);
    expect(result.current.toasts[0].title).toBe("Success!");
    expect(result.current.toasts[0].phase).toBe("entering");
    act(() => vi.advanceTimersByTime(400));
    expect(result.current.toasts.every((toast) => toast.phase === "visible")).toBe(true);
  });

  it.each([ ["fade", 400], ["slide", 400], ["bounce", 500] ] as const)(
    "keeps %s exits mounted until %i ms has elapsed", (animation, duration) => {
      const { result } = renderHook(useToastPreview);
      act(() => result.current.showToast({ ...DEFAULT_TOAST_CONFIG, animation, durationMs: 1000 }));
      act(() => vi.advanceTimersByTime(1000));
      expect(result.current.toasts[0].phase).toBe("exiting");
      act(() => vi.advanceTimersByTime(duration - 1));
      expect(result.current.toasts).toHaveLength(1);
      act(() => vi.advanceTimersByTime(1));
      expect(result.current.toasts).toEqual([]);
      expect(vi.getTimerCount()).toBe(0);
    },
  );

  it("handles persistent and staggered notifications independently", () => {
    const { result } = renderHook(useToastPreview);
    act(() => result.current.showToast({ ...DEFAULT_TOAST_CONFIG, durationMs: 1000 }));
    act(() => vi.advanceTimersByTime(500));
    act(() => {
      result.current.showToast({ ...DEFAULT_TOAST_CONFIG, title: "Second", durationMs: 1000 });
      result.current.showToast({ ...DEFAULT_TOAST_CONFIG, title: "Persistent", durationMs: 0 });
    });
    act(() => vi.advanceTimersByTime(900));
    expect(result.current.toasts.map((toast) => toast.title)).toEqual(["Second", "Persistent"]);
    act(() => vi.advanceTimersByTime(10000));
    expect(result.current.toasts.map((toast) => toast.title)).toEqual(["Persistent"]);
    expect(vi.getTimerCount()).toBe(0);
    act(() => result.current.clearToasts());
    expect(result.current.toasts).toEqual([]);
  });

  it("cancels entrance and auto-dismiss timers on early manual dismissal", () => {
    const { result } = renderHook(useToastPreview);
    let id = "";
    act(() => { id = result.current.showToast(DEFAULT_TOAST_CONFIG); });
    act(() => { result.current.dismissToast(id); result.current.dismissToast(id); result.current.dismissToast("missing"); });
    expect(result.current.toasts[0].phase).toBe("exiting");
    expect(vi.getTimerCount()).toBe(1);
    act(() => vi.advanceTimersByTime(400));
    expect(result.current.toasts).toEqual([]);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("clears every timer on clearing and unmounting in Strict Mode", () => {
    const wrapper = ({ children }: { children: ReactNode }) => <StrictMode>{children}</StrictMode>;
    const { result, unmount } = renderHook(useToastPreview, { wrapper });
    act(() => { result.current.showToast(DEFAULT_TOAST_CONFIG); result.current.showToast(DEFAULT_TOAST_CONFIG); });
    expect(vi.getTimerCount()).toBe(4);
    act(() => result.current.clearToasts());
    expect(vi.getTimerCount()).toBe(0);
    expect(result.current.toasts).toEqual([]);
    act(() => result.current.showToast(DEFAULT_TOAST_CONFIG));
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("skips entrance and exit delays for reduced motion", () => {
    vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
    const { result } = renderHook(useToastPreview);
    act(() => result.current.showToast({ ...DEFAULT_TOAST_CONFIG, durationMs: 1000 }));
    expect(result.current.toasts[0].phase).toBe("visible");
    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.toasts).toEqual([]);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("settles active transitions when reduced motion is enabled", () => {
    let listener: (() => void) | undefined;
    const media = { matches: false, addEventListener: vi.fn((_event: string, next: () => void) => { listener = next; }), removeEventListener: vi.fn() };
    vi.stubGlobal("matchMedia", vi.fn(() => media));
    const { result, unmount } = renderHook(useToastPreview);
    act(() => { result.current.showToast(DEFAULT_TOAST_CONFIG); result.current.showToast(DEFAULT_TOAST_CONFIG); });
    act(() => result.current.dismissToast(result.current.toasts[0].id));
    media.matches = true;
    act(() => listener?.());
    expect(result.current.toasts).toHaveLength(1);
    expect(result.current.toasts[0].phase).toBe("visible");
    expect(vi.getTimerCount()).toBe(1);
    unmount();
    expect(media.removeEventListener).toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("preserves position and animation snapshots and clears persistent toasts without close buttons", () => {
    render(<ToastBuilder />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Persistent (no auto-dismiss)" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Show close button" }));
    fireEvent.click(screen.getByRole("button", { name: "Show Notification" }));
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "Second toast" } });
    fireEvent.click(screen.getByRole("radio", { name: "Bottom Left" }));
    fireEvent.click(screen.getByRole("radio", { name: "Bounce" }));
    fireEvent.click(screen.getByRole("button", { name: "Show Notification" }));
    const viewport = screen.getByRole("region", { name: "Triggered notifications" });
    const first = within(viewport).getByText("Success!");
    const second = within(viewport).getByText("Second toast");
    expect(first.closest("[data-position]")).toHaveAttribute("data-position", "top-right");
    expect(second.closest("[data-position]")).toHaveAttribute("data-position", "bottom-left");
    expect(first.closest("[data-animation]")).toHaveAttribute("data-animation", "slide");
    expect(second.closest("[data-animation]")).toHaveAttribute("data-animation", "bounce");
    expect(within(viewport).queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Second toast");
    fireEvent.click(screen.getByRole("button", { name: "Clear notifications" }));
    expect(within(viewport).queryByText("Success!")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Clear notifications" })).toBeDisabled();
  });
});
