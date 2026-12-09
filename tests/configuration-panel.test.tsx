import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ColorField } from "@/components/toast-builder/color-field";
import { ConfigurationPanel } from "@/components/toast-builder/configuration-panel";
import { useToastBuilder } from "@/hooks/use-toast-builder";

function Harness() {
  const { state, dispatch } = useToastBuilder();
  return <><ConfigurationPanel config={state.config} dispatch={dispatch} />
    <output data-testid="config">{JSON.stringify(state.config)}</output></>;
}

function config() {
  return JSON.parse(screen.getByTestId("config").textContent ?? "{}");
}

describe("configuration panel", () => {
  // jsdom has no layout; the slider needs a nonzero track to position its thumb.
  beforeEach(() => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      x: 0, y: 0, top: 0, left: 0, right: 300, bottom: 20, width: 300, height: 20,
      toJSON: () => ({}),
    });
  });
  afterEach(() => vi.restoreAllMocks());
  it("edits content and changes type with its color while keeping other settings", () => {
    render(<Harness />);
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "Updated title" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Line one\nLine two" } });
    fireEvent.click(screen.getByRole("radio", { name: "Error" }));
    expect(config()).toMatchObject({ title: "Updated title", message: "Line one\nLine two",
      type: "error", backgroundColor: "#ef4444" });
    expect(screen.getByLabelText("Background", { exact: true })).toHaveValue("#ef4444");
    expect(screen.getByRole("radio", { name: "Error" })).toHaveAttribute("aria-checked", "true");
  });

  it("derives persistence from duration and restores the default", async () => {
    render(<Harness />);
    const slider = await screen.findByRole("slider", { name: "Duration" });
    fireEvent.click(screen.getByRole("checkbox", { name: "Persistent (no auto-dismiss)" }));
    expect(config().durationMs).toBe(0);
    expect(screen.getByText("Persistent", { exact: true })).toBeVisible();
    expect(slider).toBeDisabled();
    fireEvent.click(screen.getByRole("checkbox", { name: "Persistent (no auto-dismiss)" }));
    expect(config().durationMs).toBe(3000);
    expect(slider).not.toBeDisabled();
  });

  it("updates duration with the keyboard in half-second increments", async () => {
    render(<Harness />);
    fireEvent.keyDown(await screen.findByRole("slider", { name: "Duration" }), { key: "ArrowRight" });
    expect(config().durationMs).toBe(3500);
  });

  it("updates position, animation, and display options independently", () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole("radio", { name: "Bottom Left" }));
    fireEvent.click(screen.getByRole("radio", { name: "Bounce" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Show icon" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Show close button" }));
    expect(config()).toMatchObject({ position: "bottom-left", animation: "bounce", showIcon: false, showCloseButton: false });
    expect(within(screen.getByRole("radiogroup", { name: "Position" })).getAllByRole("radio")).toHaveLength(6);
  });

  it("preserves valid configuration during incomplete color edits and resyncs on type changes", () => {
    render(<Harness />);
    const input = screen.getByLabelText("Background", { exact: true });
    fireEvent.change(input, { target: { value: "#12" } });
    expect(input).toHaveValue("#12");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(config().backgroundColor).toBe("#22c55e");
    expect(screen.getByText(/Use a six-digit hex color/)).toBeVisible();
    fireEvent.change(input, { target: { value: "#123456" } });
    expect(config().backgroundColor).toBe("#123456");
    expect(input).toHaveAttribute("aria-invalid", "false");
    fireEvent.change(input, { target: { value: "#bad" } });
    fireEvent.click(screen.getByRole("radio", { name: "Warning" }));
    expect(input).toHaveValue("#f59e0b");
    expect(screen.queryByText(/Use a six-digit hex color/)).not.toBeInTheDocument();
  });

  it("supports native color selection and external configuration changes", () => {
    const onChange = vi.fn();
    const { rerender } = render(<ColorField label="Test color" value="#123456" onChange={onChange} />);
    fireEvent.change(screen.getByLabelText("Test color picker"), { target: { value: "#abcdef" } });
    expect(onChange).toHaveBeenCalledWith("#abcdef");
    rerender(<ColorField label="Test color" value="#ffffff" onChange={onChange} />);
    expect(screen.getByLabelText("Test color", { exact: true })).toHaveValue("#ffffff");
  });
});
