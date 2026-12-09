import { TOAST_POSITIONS } from "@/constants/toast";
import { BellRing } from "lucide-react";
import type { ToastInstance } from "@/types/toast";
import { ToastItem } from "./toast-item";
import "./toast-preview.css";

export function ToastViewport({ toasts, onDismiss, bounded = false }: {
  toasts: readonly ToastInstance[];
  onDismiss: (id: string) => void;
  bounded?: boolean;
}) {
  return (
    <div role="region" aria-label="Triggered notifications" tabIndex={bounded ? 0 : undefined} className={bounded ? "tb-viewport tb-viewport-bounded" : "tb-viewport tb-viewport-fixed"}>
      {bounded && toasts.length === 0 && (
        <div className="tb-empty">
          <span className="tb-empty-icon"><BellRing className="size-5" aria-hidden="true" strokeWidth={1.5} /></span>
          <p className="tb-empty-title">Your preview starts here</p>
          <p className="tb-empty-description">Show a notification to see your design in action.</p>
        </div>
      )}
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
      <div className="tb-announcements" role="status" aria-live="polite" aria-atomic="false" aria-relevant="additions">
        {toasts.filter((toast) => toast.phase !== "exiting").map((toast) => (
          <p key={toast.id}>{toast.type}: {toast.title} {toast.message}</p>
        ))}
      </div>
    </div>
  );
}
