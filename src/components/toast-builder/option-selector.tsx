import { useId, type ReactNode } from "react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

interface Option<T extends string> {
  value: T;
  label: string;
  icon?: ReactNode;
}

export function OptionSelector<T extends string>({ label, value, options, onChange, className }: {
  label: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
  className?: string;
}) {
  const id = useId();
  return (
    <fieldset className="min-w-0 space-y-2">
      <legend className="text-sm font-medium">{label}</legend>
      <RadioGroup aria-label={label} value={value} onValueChange={(next) => {
        const option = options.find((item) => item.value === next);
        if (option) onChange(option.value);
      }} className={cn("grid grid-cols-2 gap-2", className)}>
        {options.map((option) => (
          <Label key={option.value} htmlFor={`${id}-${option.value}`}
            className="relative flex min-h-9 min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-border/80 bg-background/40 px-2 py-2 transition-colors hover:border-primary/40 hover:bg-accent/50 has-data-checked:border-primary/60 has-data-checked:bg-primary/8 has-data-checked:text-primary has-data-checked:shadow-xs has-focus-visible:ring-2 has-focus-visible:ring-ring">
            <RadioGroupItem id={`${id}-${option.value}`} value={option.value} className="sr-only" />
            {option.icon}
            <span className="min-w-0 break-words text-xs leading-snug">{option.label}</span>
          </Label>
        ))}
      </RadioGroup>
    </fieldset>
  );
}
