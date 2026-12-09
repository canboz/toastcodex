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
    <div className="min-w-0 space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex min-w-0 gap-2">
        <Input type="color" aria-label={`${label} picker`} value={value}
          onChange={(event) => update(event.target.value)} className="h-10 w-12 shrink-0 cursor-pointer p-1" />
        <Input id={id} value={draft} onChange={(event) => update(event.target.value)}
          spellCheck={false} autoComplete="off" aria-invalid={invalid}
          aria-describedby={invalid ? `${id}-error` : undefined} className="h-10 font-mono" />
      </div>
      {invalid && <p id={`${id}-error`} className="text-xs text-destructive">Use a six-digit hex color, such as #22c55e.</p>}
    </div>
  );
}
