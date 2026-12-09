import { useId } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import type { ToastConfig } from "@/types/toast";

export function DisplayOptions({ config, onChange }: {
  config: Readonly<ToastConfig>;
  onChange: (patch: Partial<ToastConfig>) => void;
}) {
  const id = useId();
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {([{ key: "showIcon", label: "Show icon" }, { key: "showCloseButton", label: "Show close button" }] as const).map(({ key, label }) => (
        <div key={key} className="flex min-h-10 items-center justify-between gap-3 rounded-lg border border-border/70 bg-background/50 px-3 py-2">
          <Label htmlFor={`${id}-${key}`} className="cursor-pointer text-xs">{label}</Label>
          <Switch id={`${id}-${key}`} checked={config[key]} onCheckedChange={(checked) => onChange({ [key]: checked })} />
        </div>
      ))}
    </div>
  );
}
