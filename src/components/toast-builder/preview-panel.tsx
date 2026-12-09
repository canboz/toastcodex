import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import type { ToastConfig } from "@/types/toast";
import { Button } from "@/components/ui/button";
import { Play, Trash2 } from "lucide-react";
import { useToastPreview } from "@/hooks/use-toast-preview";
import { ToastViewport } from "./toast-viewport";

export function PreviewPanel({ config }: { config: Readonly<ToastConfig> }) {
  const { toasts, showToast, dismissToast, clearToasts } = useToastPreview();
  return (
    <Card className="min-w-0">
      <CardHeader>
        <h2 className="text-lg font-semibold">Live preview</h2>
        <CardDescription>Show a notification to preview your current settings.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-xs leading-relaxed text-muted-foreground">Each notification keeps the settings it was created with.</p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => showToast(config)}><Play aria-hidden="true" />Show Notification</Button>
          <Button variant="outline" disabled={toasts.length === 0} onClick={clearToasts}><Trash2 aria-hidden="true" />Clear notifications</Button>
        </div>
        <ToastViewport toasts={toasts} onDismiss={dismissToast} />
        <div className="sr-only" role="status" aria-live="polite" aria-atomic="false" aria-relevant="additions">
          {toasts.filter((toast) => toast.phase !== "exiting").map((toast) => (
            <p key={toast.id}>{toast.type}: {toast.title} {toast.message}</p>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
