import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import type { ToastConfig } from "@/types/toast";
import { LiveSample } from "./live-sample";

export function PreviewPanel({ config }: { config: Readonly<ToastConfig> }) {
  return (
    <Card className="min-w-0 lg:sticky lg:top-6">
      <CardHeader>
        <h2 className="text-lg font-semibold">Live preview</h2>
        <CardDescription>Your design updates as you edit.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <LiveSample config={config} />
        <p className="text-xs leading-relaxed text-muted-foreground">
          This sample stays visible. Its close button is disabled so you can keep editing.
        </p>
      </CardContent>
    </Card>
  );
}
