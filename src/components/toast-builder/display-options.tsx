import { useId } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { ToastConfig } from "@/types/toast";

export function DisplayOptions({ config, onChange }: {
  config: Readonly<ToastConfig>;
  onChange: (patch: Partial<ToastConfig>) => void;
}) {
  const id = useId();
  return (
    <fieldset className="space-y-3">
      <legend className="mb-3 text-sm font-medium">Display options</legend>
      {([{ key: "showIcon", label: "Show icon" }, { key: "showCloseButton", label: "Show close button" }] as const).map(({ key, label }) => (
        <div key={key} className="flex items-center gap-3 rounded-lg border border-border/70 bg-background/50 px-3 py-2.5">
          <Checkbox id={`${id}-${key}`} checked={config[key]} onCheckedChange={(checked) => onChange({ [key]: checked })} />
          <Label htmlFor={`${id}-${key}`}>{label}</Label>
        </div>
      ))}
    </fieldset>
  );
}
