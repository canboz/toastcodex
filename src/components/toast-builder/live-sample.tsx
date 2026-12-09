import { TOAST_POSITION_CLASSES } from "@/constants/toast-position";
import { cn } from "@/lib/utils";
import type { ToastConfig } from "@/types/toast";
import { ToastItem } from "./toast-item";

export function LiveSample({ config }: { config: Readonly<ToastConfig> }) {
  return (
    <div role="region" aria-label="Live toast sample" aria-live="off"
      className="h-100 min-w-0 overflow-auto rounded-lg border border-dashed bg-muted/30">
      <div className={cn("grid min-h-full min-w-0 p-4", TOAST_POSITION_CLASSES[config.position])}>
        <ToastItem config={config} />
      </div>
    </div>
  );
}
