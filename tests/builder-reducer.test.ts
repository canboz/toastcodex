import { describe, expect, it } from "vitest";
import { DEFAULT_TOAST_CONFIG } from "@/constants/toast";
import { builderReducer, createInitialBuilderState } from "@/lib/toast/builder-reducer";

const save = { type: "preset/save", id: "preset-1", name: "  My preset  ",
  createdAt: "2026-12-09T12:00:00.000Z" } as const;

describe("builder domain", () => {
  it("starts with reference defaults and independent state objects", () => {
    const state = createInitialBuilderState();
    expect(state).toEqual({ config: DEFAULT_TOAST_CONFIG, presets: [] });
    expect(state.config).not.toBe(DEFAULT_TOAST_CONFIG);
    expect(createInitialBuilderState().presets).not.toBe(state.presets);
    expect(state.config).toMatchObject({ durationMs: 3000, position: "top-right", animation: "slide" });
  });

  it("changes type and default color together while retaining custom content", () => {
    const initial = createInitialBuilderState();
    const edited = builderReducer(initial, { type: "config/update", patch: {
      title: "Custom title", textColor: "#123456", backgroundColor: "#000000",
    } });
    const next = builderReducer(edited, { type: "config/setType", toastType: "error" });
    expect(next.config).toMatchObject({ type: "error", backgroundColor: "#ef4444",
      title: "Custom title", textColor: "#123456" });
    expect(initial.config.title).toBe("Success!");
    expect(edited.config.type).toBe("success");
  });

  it("uses zero for persistence and restores the default duration", () => {
    const persistent = builderReducer(createInitialBuilderState(), {
      type: "config/setPersistence", persistent: true,
    });
    expect(persistent.config.durationMs).toBe(0);
    expect(builderReducer(persistent, { type: "config/setPersistence", persistent: false })
      .config.durationMs).toBe(3000);
  });

  it("rejects invalid configuration updates atomically", () => {
    const state = createInitialBuilderState();
    expect(builderReducer(state, { type: "config/update", patch: {
      durationMs: 1234, title: "Should not apply",
    } })).toBe(state);
  });

  it("saves trimmed immutable snapshots and applies the entire preset", () => {
    const persistent = builderReducer(createInitialBuilderState(), {
      type: "config/setPersistence", persistent: true,
    });
    const saved = builderReducer(persistent, save);
    expect(saved.presets[0].name).toBe("My preset");
    expect(saved.presets[0].config).not.toBe(persistent.config);
    const edited = builderReducer(saved, { type: "config/update", patch: { title: "Edited", durationMs: 5000 } });
    expect(edited.presets[0].config.title).toBe("Success!");
    const applied = builderReducer(edited, { type: "preset/apply", id: save.id });
    expect(applied.config).toEqual(saved.presets[0].config);
    expect(applied.config.durationMs).toBe(0);
    expect(applied.config).not.toBe(saved.presets[0].config);
  });

  it("rejects blank names and duplicate IDs, but permits duplicate names", () => {
    const initial = createInitialBuilderState();
    expect(builderReducer(initial, { ...save, name: "  " })).toBe(initial);
    const saved = builderReducer(initial, save);
    expect(builderReducer(saved, save)).toBe(saved);
    expect(builderReducer(saved, { ...save, id: "preset-2" }).presets).toHaveLength(2);
  });

  it("deletes a preset without applying its configuration", () => {
    const saved = builderReducer(createInitialBuilderState(), save);
    const edited = builderReducer(saved, { type: "config/update", patch: { title: "Keep this" } });
    const deleted = builderReducer(edited, { type: "preset/delete", id: save.id });
    expect(deleted.presets).toEqual([]);
    expect(deleted.config).toBe(edited.config);
    expect(saved.presets).toHaveLength(1);
    expect(builderReducer(deleted, { type: "preset/apply", id: "missing" })).toBe(deleted);
  });

  it("hydrates copied presets, excludes invalid entries, and deduplicates IDs", () => {
    const saved = builderReducer(createInitialBuilderState(), save);
    const preset = saved.presets[0];
    const hydrated = builderReducer(createInitialBuilderState(), { type: "presets/hydrate",
      presets: [preset, preset, { ...preset, id: "bad", name: "" }],
    });
    expect(hydrated.presets).toEqual([preset]);
    expect(hydrated.presets[0]).not.toBe(preset);
    expect(hydrated.presets[0].config).not.toBe(preset.config);
  });
});
