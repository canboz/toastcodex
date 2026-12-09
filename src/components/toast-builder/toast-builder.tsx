"use client";

import { useToastBuilder } from "@/hooks/use-toast-builder";
import { ConfigurationPanel } from "./configuration-panel";
import { PreviewPanel } from "./preview-panel";

export function ToastBuilder() {
  const { state, dispatch } = useToastBuilder();
  return (
    <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <ConfigurationPanel config={state.config} dispatch={dispatch} />
      <PreviewPanel config={state.config} />
    </div>
  );
}
