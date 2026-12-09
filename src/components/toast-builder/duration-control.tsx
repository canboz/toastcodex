import { useId } from "react";
import { Switch } from "@/components/ui/switch";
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
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2 text-sm">
        <span id={`${id}-label`} className="font-medium">Duration</span>
        <span className="rounded-md border border-primary/15 bg-primary/5 px-2 py-0.5 text-xs font-medium text-primary tabular-nums">{persistent ? "Persistent" : `${durationMs / 1000}s`}</span>
      </div>
      <Slider aria-labelledby={`${id}-label`} aria-describedby={`${id}-hint`}
        thumbProps={{ "aria-labelledby": `${id}-label`, "aria-describedby": `${id}-hint`,
          "aria-valuetext": `${(persistent ? DURATION.default : durationMs) / 1000} seconds` }}
        min={DURATION.min} max={DURATION.max} step={DURATION.step}
        value={[persistent ? DURATION.default : durationMs]} disabled={persistent}
        onValueChange={(value) => {
          const next = Array.isArray(value) ? value[0] : value;
          if (typeof next === "number") onDurationChange(next);
        }} className="py-2 [&_[data-slot=slider-track]]:h-1.5 [&_[data-slot=slider-thumb]]:size-3.5" />
      <p id={`${id}-hint`} className="text-xs text-muted-foreground">1–10 seconds, in half-second steps.</p>
      <div className="flex items-center justify-between gap-3">
        <Label htmlFor={`${id}-persistent`} className="cursor-pointer text-xs leading-relaxed">Persistent (no auto-dismiss)</Label>
        <Switch id={`${id}-persistent`} checked={persistent} onCheckedChange={onPersistenceChange} />
      </div>
    </div>
  );
}
