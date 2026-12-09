"use client";

import { useToastBuilder } from "@/hooks/use-toast-builder";
import { ConfigurationPanel } from "./configuration-panel";
import { PreviewPanel } from "./preview-panel";
import { PresetManager } from "./preset-manager";
import { CodeExportPanel } from "./code-export-panel";

export function ToastBuilder() {
  const { state, dispatch, presetStorage } = useToastBuilder();
  return (
    <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
      <ConfigurationPanel config={state.config} dispatch={dispatch} />
      <div className="min-w-0 space-y-5">
        <PreviewPanel config={state.config} />
        <PresetManager presets={state.presets} dispatch={dispatch} {...presetStorage} />
        <CodeExportPanel config={state.config} />
      </div>
    </div>
  );
}
