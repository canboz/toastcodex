"use client";

import { SlidersHorizontal } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { useToastBuilder } from "@/hooks/use-toast-builder";
import { ConfigurationPanel } from "./configuration-panel";

export function ToastBuilder() {
  const { state, dispatch } = useToastBuilder();
  return (
    <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <ConfigurationPanel config={state.config} dispatch={dispatch} />
      <Card className="min-w-0 lg:sticky lg:top-6">
        <CardHeader>
          <h2 className="text-lg font-semibold">Workspace</h2>
          <CardDescription>Your toast preview will live here.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-lg border border-dashed bg-muted/30 p-6 text-center">
            <SlidersHorizontal aria-hidden="true" className="size-6 text-muted-foreground" />
            <p className="font-medium">Start with your configuration</p>
            <p className="max-w-xs text-sm text-muted-foreground">Choose your content, colors, and behavior. Live preview is coming in the next phase.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
