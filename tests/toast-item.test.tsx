import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ToastBuilder } from "@/components/toast-builder/toast-builder";
import { ToastItem } from "@/components/toast-builder/toast-item";
import { DEFAULT_TOAST_CONFIG } from "@/constants/toast";

describe("toast rendering", () => {
  it("starts empty and only shows notifications when triggered", () => {
    render(<ToastBuilder />);
    expect(screen.queryByRole("region", { name: "Live toast sample" })).not.toBeInTheDocument();
    const viewport = screen.getByRole("region", { name: "Triggered notifications" });
    expect(within(viewport).queryByText("Success!")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show Notification" }));
    expect(within(viewport).getByText("Success!")).toBeVisible();
  });

  it("renders safe text with line breaks and supports empty content", () => {
    const { container, rerender } = render(<ToastItem config={{ ...DEFAULT_TOAST_CONFIG,
      title: "<script>alert('hello')</script>", message: "Line 1\nLine 2" }} />);
    expect(screen.getByText("<script>alert('hello')</script>")).toBeVisible();
    expect(screen.getByText("Line 1 Line 2")).toHaveClass("whitespace-pre-wrap");
    expect(container.querySelector("script")).toBeNull();
    rerender(<ToastItem config={{ ...DEFAULT_TOAST_CONFIG, title: "", message: "", showIcon: false, showCloseButton: false }} />);
    expect(container.querySelector("p")).toBeNull();
    expect(container.querySelector('[data-slot="toast-icon"]')).toBeNull();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("supports custom colors and manual dismissal", () => {
    const onDismiss = vi.fn();
    const { container } = render(<ToastItem config={{ ...DEFAULT_TOAST_CONFIG,
      backgroundColor: "#123456", textColor: "#abcdef" }} onDismiss={onDismiss} />);
    expect(container.querySelector('[data-slot="card"]')).toHaveStyle({ backgroundColor: "#123456", color: "#abcdef" });
    fireEvent.click(screen.getByRole("button", { name: "Dismiss notification" }));
    expect(onDismiss).toHaveBeenCalledOnce();
  });
});
