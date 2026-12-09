"use client";

import { useReducer } from "react";
import { builderReducer, createInitialBuilderState } from "@/lib/toast/builder-reducer";
import { usePresetStorage } from "@/hooks/use-preset-storage";

export function useToastBuilder() {
  const [state, dispatch] = useReducer(builderReducer, undefined, createInitialBuilderState);
  const presetStorage = usePresetStorage(state.presets, dispatch);
  return { state, dispatch, presetStorage };
}
