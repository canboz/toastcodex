import { useId } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { DURATION } from "@/constants/toast";

export function DurationControl({ durationMs, onDurationChange, onPersistenceChange }: {
  durationMs: number;
  onDurationChange: (value: number) => void;
  onPersistenceChange: (persistent: boolean) => void;
}) {
  const id = useId();
  const persistent = durationMs === 0;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 text-sm">
        <span id={`${id}-label`} className="font-medium">Duration</span>
        <span className="text-muted-foreground tabular-nums">{persistent ? "Persistent" : `${durationMs / 1000}s`}</span>
      </div>
      <Slider aria-labelledby={`${id}-label`} aria-describedby={`${id}-hint`}
        thumbProps={{ "aria-labelledby": `${id}-label`, "aria-describedby": `${id}-hint`,
          "aria-valuetext": `${(persistent ? DURATION.default : durationMs) / 1000} seconds` }}
        min={DURATION.min} max={DURATION.max} step={DURATION.step}
        value={[persistent ? DURATION.default : durationMs]} disabled={persistent}
        onValueChange={(value) => {
          const next = Array.isArray(value) ? value[0] : value;
          if (typeof next === "number") onDurationChange(next);
        }} className="py-2" />
      <p id={`${id}-hint`} className="text-xs text-muted-foreground">1–10 seconds, in half-second steps.</p>
      <div className="flex items-center gap-3">
        <Checkbox id={`${id}-persistent`} checked={persistent} onCheckedChange={onPersistenceChange} />
        <Label htmlFor={`${id}-persistent`} className="leading-relaxed">Persistent (no auto-dismiss)</Label>
      </div>
    </div>
  );
}
