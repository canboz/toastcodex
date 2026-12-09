import { Monitor } from "lucide-react";
import { PanelHeading } from "./panel-heading";
import { Card, CardContent } from "@/components/ui/card";
import type { ToastConfig } from "@/types/toast";
import { Button } from "@/components/ui/button";
import { Play, Trash2 } from "lucide-react";
import { useToastPreview } from "@/hooks/use-toast-preview";
import { ToastViewport } from "./toast-viewport";
import { useRef } from "react";

export function PreviewPanel({ config }: { config: Readonly<ToastConfig> }) {
  const { toasts, showToast, dismissToast, clearToasts } = useToastPreview();
  const trigger = useRef<HTMLButtonElement>(null);
  function dismiss(id: string) {
    trigger.current?.focus();
    dismissToast(id);
  }
  function clear() {
    clearToasts();
    trigger.current?.focus();
  }
  return (
    <Card className="min-w-0">
      <PanelHeading icon={Monitor} title="Live preview" description="Show a notification to preview your current settings." badge="Interactive" />
      <CardContent className="space-y-3">
        <p className="text-xs leading-relaxed text-muted-foreground">Each notification keeps the settings it was created with.</p>
        <div className="flex flex-wrap gap-2">
          <Button ref={trigger} onClick={() => showToast(config)}><Play aria-hidden="true" />Show Notification</Button>
          <Button variant="outline" disabled={toasts.length === 0} onClick={clear}><Trash2 aria-hidden="true" />Clear notifications</Button>
        </div>
        <ToastViewport toasts={toasts} onDismiss={dismiss} bounded />
      </CardContent>
    </Card>
  );
}
