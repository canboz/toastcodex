import { TOAST_POSITIONS } from "@/constants/toast";
import type { ToastInstance } from "@/types/toast";
import { ToastItem } from "./toast-item";
import "./toast-preview.css";

export function ToastViewport({ toasts, onDismiss }: {
  toasts: readonly ToastInstance[];
  onDismiss: (id: string) => void;
}) {
  return (
    <div role="region" aria-label="Triggered notifications" className="toast-preview-canvas relative h-100 min-w-0 overflow-auto rounded-lg border border-dashed bg-muted/30">
      {toasts.length === 0 && <p className="flex h-full items-center justify-center p-6 text-center text-sm text-muted-foreground">Show a notification to test its behavior.</p>}
      <div className="toast-preview-layer">
      {TOAST_POSITIONS.map((position) => {
        const stack = toasts.filter((toast) => toast.position === position);
        if (!stack.length) return null;
        return (
          <div key={position} data-position={position} className="toast-position-stack">
            {stack.map((toast) => (
              <div key={toast.id} data-toast-id={toast.id} data-phase={toast.phase} data-animation={toast.animation} className="toast-entry">
                <div className="toast-entry-content">
                  <div className="toast-motion">
                    <ToastItem config={toast} onDismiss={toast.phase === "exiting" ? undefined : () => onDismiss(toast.id)} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      })}
      </div>
    </div>
  );
}
