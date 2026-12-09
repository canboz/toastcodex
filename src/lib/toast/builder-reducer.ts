import { DEFAULT_TOAST_CONFIG, DURATION, TOAST_COLORS } from "@/constants/toast";
import { copyToastConfig, isToastConfig, isToastPreset } from "@/lib/toast/validation";
import type { BuilderAction, BuilderState, ToastPreset } from "@/types/toast";

export function createInitialBuilderState(): BuilderState {
  return { config: copyToastConfig(DEFAULT_TOAST_CONFIG), presets: [] };
}

function copyPreset(preset: ToastPreset): ToastPreset {
  return {
    id: preset.id, name: preset.name.trim(), createdAt: preset.createdAt,
    config: copyToastConfig(preset.config),
  };
}

/** IDs and timestamps are supplied by callers to keep transitions deterministic. */
export function builderReducer(state: BuilderState, action: BuilderAction): BuilderState {
  switch (action.type) {
    case "config/update": {
      const config = { ...state.config, ...action.patch };
      return isToastConfig(config) ? { ...state, config: copyToastConfig(config) } : state;
    }
    case "config/setType":
      return { ...state, config: {
        ...state.config, type: action.toastType, backgroundColor: TOAST_COLORS[action.toastType],
      } };
    case "config/setPersistence":
      return { ...state, config: {
        ...state.config, durationMs: action.persistent ? 0 : DURATION.default,
      } };
    case "preset/save": {
      const preset = { id: action.id, name: action.name.trim(), createdAt: action.createdAt,
        config: copyToastConfig(state.config) };
      if (!isToastPreset(preset) || state.presets.some((item) => item.id === preset.id)) return state;
      return { ...state, presets: [...state.presets, preset] };
    }
    case "preset/apply": {
      const preset = state.presets.find((item) => item.id === action.id);
      return preset ? { ...state, config: copyToastConfig(preset.config) } : state;
    }
    case "preset/delete":
      return { ...state, presets: state.presets.filter((preset) => preset.id !== action.id) };
    case "presets/hydrate": {
      const ids = new Set<string>();
      const presets = action.presets.filter((preset) => {
        if (!isToastPreset(preset) || ids.has(preset.id)) return false;
        ids.add(preset.id);
        return true;
      }).map(copyPreset);
      return { ...state, presets };
    }
    default: {
      const exhaustive: never = action;
      return exhaustive;
    }
  }
}
