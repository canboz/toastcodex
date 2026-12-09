import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LiveSample } from "@/components/toast-builder/live-sample";
import { ToastBuilder } from "@/components/toast-builder/toast-builder";
import { ToastItem } from "@/components/toast-builder/toast-item";
import { DEFAULT_TOAST_CONFIG } from "@/constants/toast";

afterEach(() => vi.useRealTimers());

describe("live toast sample", () => {
  it("immediately reflects editor changes without replacing the toast element", () => {
    render(<ToastBuilder />);
    const sample = screen.getByRole("region", { name: "Live toast sample" });
    const toast = sample.querySelector('[data-slot="card"]');
    expect(within(sample).getByText("Success!")).toBeVisible();
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "New title" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "First line\nSecond line" } });
    fireEvent.click(screen.getByRole("radio", { name: "Error" }));
    fireEvent.change(screen.getByLabelText("Background", { exact: true }), { target: { value: "#123456" } });
    fireEvent.change(screen.getByLabelText("Text color", { exact: true }), { target: { value: "#abcdef" } });
    expect(within(sample).getByText("New title")).toBeVisible();
    expect(within(sample).getByText("First line Second line")).toBeVisible();
    expect(toast).toHaveStyle({ backgroundColor: "#123456", color: "#abcdef" });
    expect(sample.querySelector('[data-slot="toast-icon"]')).toHaveClass("lucide-circle-x");
    fireEvent.click(screen.getByRole("checkbox", { name: "Show icon" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Show close button" }));
    expect(sample.querySelector('[data-slot="toast-icon"]')).toBeNull();
    expect(within(sample).queryByRole("button")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Bounce" }));
    expect(sample.querySelector('[data-slot="card"]')).toBe(toast);
    expect(sample).toHaveAttribute("aria-live", "off");
  });

  it("stays visible after duration elapses and cannot be dismissed", () => {
    vi.useFakeTimers();
    render(<LiveSample config={{ ...DEFAULT_TOAST_CONFIG, durationMs: 1000 }} />);
    const close = screen.getByRole("button", { name: "Dismiss notification" });
    expect(close).toBeDisabled();
    fireEvent.click(close);
    act(() => vi.advanceTimersByTime(20000));
    expect(screen.getByText("Success!")).toBeVisible();
  });

  it("renders text safely, preserves newlines, and supports empty content", () => {
    const { rerender } = render(<LiveSample config={{ ...DEFAULT_TOAST_CONFIG,
      title: "<script>alert('hello')</script>", message: "Line 1\nLine 2" }} />);
    expect(screen.getByText("<script>alert('hello')</script>")).toBeVisible();
    expect(screen.getByText("Line 1 Line 2")).toHaveClass("whitespace-pre-wrap");
    expect(screen.getByRole("region").querySelector("script")).toBeNull();
    rerender(<LiveSample config={{ ...DEFAULT_TOAST_CONFIG, title: "", message: "", showIcon: false, showCloseButton: false }} />);
    expect(screen.getByRole("region")).toBeVisible();
    expect(screen.getByRole("region").querySelector("p")).toBeNull();
  });

  it("allows the reusable renderer to receive a future dismissal callback", () => {
    const onDismiss = vi.fn();
    render(<ToastItem config={DEFAULT_TOAST_CONFIG} onDismiss={onDismiss} />);
    fireEvent.click(screen.getByRole("button", { name: "Dismiss notification" }));
    expect(onDismiss).toHaveBeenCalledOnce();
  });
});
