import { Monitor, BellRing, Trash2 } from "lucide-react";
import { PanelHeading } from "./panel-heading";
import { Card, CardContent } from "@/components/ui/card";
import type { ToastConfig } from "@/types/toast";
import { Button } from "@/components/ui/button";
import { useToastPreview } from "@/hooks/use-toast-preview";
import { ToastViewport } from "./toast-viewport";
import { PreviewBrowser } from "./preview-browser";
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
      <CardContent className="space-y-4">
        <PreviewBrowser>
          <ToastViewport toasts={toasts} onDismiss={dismiss} bounded />
        </PreviewBrowser>
        <div className="flex flex-wrap items-center gap-2">
          <Button ref={trigger} size="lg" className="flex-1 gap-2 rounded-lg px-3 shadow-sm sm:flex-none" onClick={() => showToast(config)}><BellRing aria-hidden="true" />Show Notification</Button>
          <Button variant="outline" size="lg" className="flex-1 gap-2 rounded-lg px-3 text-muted-foreground hover:border-destructive/30 hover:bg-destructive/5 hover:text-destructive sm:ml-auto sm:flex-none" disabled={toasts.length === 0} onClick={clear}><Trash2 aria-hidden="true" />Clear notifications</Button>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">Each notification keeps the settings it was created with.</p>
      </CardContent>
    </Card>
  );
}
