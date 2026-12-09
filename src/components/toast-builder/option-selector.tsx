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
    <fieldset className="min-w-0 space-y-3">
      <legend className="text-sm font-medium">{label}</legend>
      <RadioGroup aria-label={label} value={value} onValueChange={(next) => {
        const option = options.find((item) => item.value === next);
        if (option) onChange(option.value);
      }} className={cn("grid grid-cols-2 gap-2", className)}>
        {options.map((option) => (
          <Label key={option.value} htmlFor={`${id}-${option.value}`}
            className="relative flex min-h-12 min-w-0 cursor-pointer items-center gap-2 rounded-lg border p-3 transition-colors hover:bg-muted has-data-checked:border-primary has-data-checked:bg-primary/5 has-focus-visible:ring-2 has-focus-visible:ring-ring">
            <RadioGroupItem id={`${id}-${option.value}`} value={option.value} className="after:hidden" />
            {option.icon}
            <span className="min-w-0 break-words text-xs leading-snug sm:text-sm">{option.label}</span>
          </Label>
        ))}
      </RadioGroup>
    </fieldset>
  );
}
