import { useId, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isHexColor } from "@/lib/toast/validation";

export function ColorField({ label, value, onChange }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  const [draft, setDraft] = useState(value);
  const [lastValue, setLastValue] = useState(value);
  // Synchronize external changes (type selection or presets) without an effect.
  if (value !== lastValue) {
    setLastValue(value);
    setDraft(value);
  }
  const invalid = !isHexColor(draft);
  function update(next: string) {
    setDraft(next);
    if (isHexColor(next)) {
      setLastValue(next);
      onChange(next);
    }
  }
  return (
    <div className="min-w-0 space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex min-w-0 items-center gap-2 rounded-lg border border-input bg-background px-2 focus-within:ring-2 focus-within:ring-ring/50">
        <Input type="color" aria-label={`${label} picker`} value={value}
          onChange={(event) => update(event.target.value)} className="size-6 shrink-0 cursor-pointer overflow-hidden rounded-md border-0 p-0 shadow-none [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-md [&::-webkit-color-swatch]:border-0 [&::-moz-color-swatch]:rounded-md [&::-moz-color-swatch]:border-0" />
        <Input id={id} value={draft} onChange={(event) => update(event.target.value)}
          spellCheck={false} autoComplete="off" aria-invalid={invalid}
          aria-describedby={invalid ? `${id}-error` : undefined} className="h-9 min-w-0 rounded-lg border-0 bg-transparent px-0 font-mono text-xs shadow-none focus-visible:ring-0 dark:bg-transparent" />
      </div>
      {invalid && <p id={`${id}-error`} className="text-xs text-destructive">Use a six-digit hex color, such as #22c55e.</p>}
    </div>
  );
}
