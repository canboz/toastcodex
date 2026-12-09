import { useId } from "react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { TOAST_POSITIONS } from "@/constants/toast";
import type { ToastPosition } from "@/types/toast";

function PositionIllustration({ position }: { position: ToastPosition }) {
  const x = position.endsWith("left") ? 8 : position.endsWith("right") ? 70 : 39;
  const y = position.startsWith("top") ? 22 : 46;
  return (
    <svg viewBox="0 0 100 68" fill="none" aria-hidden="true" focusable="false" className="w-full max-w-24">
      <rect x="1" y="1" width="98" height="66" rx="6" className="fill-card stroke-current opacity-35" />
      <path d="M1 14H99" stroke="currentColor" strokeOpacity="0.2" />
      <g fill="currentColor" opacity="0.3">
        <circle cx="9" cy="8" r="1.5" />
        <circle cx="15" cy="8" r="1.5" />
        <circle cx="21" cy="8" r="1.5" />
      </g>
      <rect x={x} y={y} width="22" height="13" rx="3" fill="currentColor" fillOpacity="0.15" stroke="currentColor" />
      <path d={`M${x + 5} ${y + 5}h12M${x + 5} ${y + 8}h7`} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function PositionSelector({ value, onChange }: {
  value: ToastPosition;
  onChange: (value: ToastPosition) => void;
}) {
  const id = useId();
  return (
    <fieldset className="min-w-0 space-y-2">
      <legend className="text-sm font-medium">Position</legend>
      <RadioGroup aria-label="Position" value={value} onValueChange={(next) => {
        const position = TOAST_POSITIONS.find((position) => position === next);
        if (position) onChange(position);
      }} className="grid grid-cols-3 gap-2">
        {TOAST_POSITIONS.map((position) => (
          <Label key={position} htmlFor={`${id}-${position}`}
            className="relative flex min-w-0 cursor-pointer flex-col items-center gap-2 rounded-lg border border-border/80 bg-background/40 p-2 text-muted-foreground transition-[color,background-color,border-color,box-shadow] duration-200 hover:border-primary/40 hover:bg-accent/50 has-data-checked:border-primary/70 has-data-checked:bg-primary/8 has-data-checked:text-primary has-data-checked:shadow-xs has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-card motion-reduce:transition-none">
            <RadioGroupItem id={`${id}-${position}`} value={position} className="sr-only" />
            <PositionIllustration position={position} />
            <span className="text-center text-[11px] leading-snug font-medium sm:text-xs">
              {position.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ")}
            </span>
          </Label>
        ))}
      </RadioGroup>
    </fieldset>
  );
}
