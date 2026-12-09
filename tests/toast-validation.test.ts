import { describe, expect, it } from "vitest";
import { DEFAULT_TOAST_CONFIG, TOAST_TYPES } from "@/constants/toast";
import { TOAST_ICONS } from "@/constants/toast-icons";
import { copyToastConfig, isHexColor, isToastConfig, isToastPreset } from "@/lib/toast/validation";

describe("toast validation", () => {
  it.each([0, 1000, 1500, 3000, 10000])("accepts supported duration %s", (durationMs) => {
    expect(isToastConfig({ ...DEFAULT_TOAST_CONFIG, durationMs })).toBe(true);
  });

  it.each([-1, 1, 999, 1250, 10500, NaN, Infinity, "3000", null])(
    "rejects unsupported duration %s", (durationMs) => {
      expect(isToastConfig({ ...DEFAULT_TOAST_CONFIG, durationMs })).toBe(false);
    },
  );

  it.each([null, undefined, [], "toast", {}, { ...DEFAULT_TOAST_CONFIG, type: "other" },
    { ...DEFAULT_TOAST_CONFIG, position: "middle" }, { ...DEFAULT_TOAST_CONFIG, animation: "spin" },
    { ...DEFAULT_TOAST_CONFIG, showIcon: "true" }, { ...DEFAULT_TOAST_CONFIG, showCloseButton: 1 },
    { ...DEFAULT_TOAST_CONFIG, title: null }, { ...DEFAULT_TOAST_CONFIG, message: 42 },
    { ...DEFAULT_TOAST_CONFIG, backgroundColor: "red" }, { ...DEFAULT_TOAST_CONFIG, textColor: "#fff" },
  ])("rejects malformed configuration %#", (value) => {
    expect(isToastConfig(value)).toBe(false);
  });

  it("allows empty text and validates six-digit hex colors", () => {
    expect(isToastConfig({ ...DEFAULT_TOAST_CONFIG, title: "", message: "" })).toBe(true);
    expect(isHexColor("#aAbBcC")).toBe(true);
    expect(isHexColor("#12345g")).toBe(false);
    expect(isHexColor(" #123456")).toBe(false);
  });

  it("copies only public fields for snapshots and later exports", () => {
    const input = { ...DEFAULT_TOAST_CONFIG, $id: "private", _internal: true };
    const copied = copyToastConfig(input);
    expect(copied).toEqual(DEFAULT_TOAST_CONFIG);
    expect(copied).not.toHaveProperty("$id");
    expect(copied).not.toHaveProperty("_internal");
  });

  it("validates preset metadata and nested configuration", () => {
    const preset = { id: "one", name: "Example", createdAt: "2026-12-09T12:00:00Z",
      config: DEFAULT_TOAST_CONFIG };
    expect(isToastPreset(preset)).toBe(true);
    for (const invalid of [null, {}, { ...preset, id: " " }, { ...preset, name: " " },
      { ...preset, createdAt: "invalid" }, { ...preset, config: {} }]) {
      expect(isToastPreset(invalid)).toBe(false);
    }
  });

  it("provides a Lucide icon for every supported notification type", () => {
    for (const type of TOAST_TYPES) expect(TOAST_ICONS[type]).toBeDefined();
  });
});
