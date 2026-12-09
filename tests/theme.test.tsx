import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeToggle } from "@/components/theme-toggle";
import { initializeTheme, THEME_INITIALIZER } from "@/lib/theme";

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove("dark");
  document.documentElement.style.colorScheme = "";
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); document.documentElement.classList.remove("dark"); });

describe("theme", () => {
  it("uses system preference unless a valid preference was saved", () => {
    initializeTheme("theme", "(prefers-color-scheme: dark)");
    expect(document.documentElement).toHaveClass("dark");
    localStorage.setItem("theme", "light");
    initializeTheme("theme", "(prefers-color-scheme: dark)");
    expect(document.documentElement).not.toHaveClass("dark");
    expect(document.documentElement.style.colorScheme).toBe("light");
  });

  it("provides a self-contained pre-hydration script", () => {
    localStorage.setItem("theme", "dark");
    new Function(THEME_INITIALIZER)();
    expect(document.documentElement).toHaveClass("dark");
  });

  it("toggles and persists the theme across remounts", async () => {
    const { unmount } = render(<ThemeToggle />);
    fireEvent.click(await screen.findByRole("button", { name: "Light mode" }));
    expect(document.documentElement).not.toHaveClass("dark");
    expect(localStorage.getItem("theme")).toBe("light");
    unmount();
    render(<ThemeToggle />);
    expect(await screen.findByRole("button", { name: "Dark mode" })).toBeEnabled();
  });

  it("still changes theme when browser storage fails", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("denied"); });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("denied"); });
    render(<ThemeToggle />);
    fireEvent.click(await screen.findByRole("button", { name: "Light mode" }));
    expect(document.documentElement).not.toHaveClass("dark");
    expect(screen.getByRole("status")).toHaveTextContent("Theme changed for this visit");
  });
});
