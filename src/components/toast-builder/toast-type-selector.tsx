import { useId } from "react";
import { Check } from "lucide-react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { TOAST_TYPES } from "@/constants/toast";
import { TOAST_ICONS } from "@/constants/toast-icons";
import { TOAST_TYPE_STYLES } from "@/constants/toast-type-styles";
import { cn } from "@/lib/utils";
import type { ToastType } from "@/types/toast";

export function ToastTypeSelector({ value, onChange }: {
  value: ToastType;
  onChange: (value: ToastType) => void;
}) {
  const id = useId();
  return (
    <fieldset className="min-w-0 space-y-2">
      <legend className="text-sm font-medium">Type</legend>
      <RadioGroup aria-label="Type" value={value} onValueChange={(next) => {
        const type = TOAST_TYPES.find((type) => type === next);
        if (type) onChange(type);
      }} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {TOAST_TYPES.map((type) => {
          const Icon = TOAST_ICONS[type];
          const selected = value === type;
          return (
            <Label key={type} htmlFor={`${id}-${type}`} className={cn(
              "relative flex min-h-18 min-w-0 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-border/80 bg-background/40 px-3 py-3 transition-[color,background-color,border-color,box-shadow] duration-200 has-data-checked:shadow-xs has-focus-visible:ring-2 has-focus-visible:ring-current has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-card motion-reduce:transition-none",
              TOAST_TYPE_STYLES[type],
            )}>
              <RadioGroupItem id={`${id}-${type}`} value={type} className="sr-only" />
              <Icon aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.75} />
              <span className="text-xs font-medium">{type[0].toUpperCase() + type.slice(1)}</span>
              <Check aria-hidden="true" className={cn("absolute top-1.5 right-1.5 size-3 transition-[opacity,transform] duration-200 motion-reduce:transition-none", selected ? "scale-100 opacity-100" : "scale-75 opacity-0")} strokeWidth={2.5} />
            </Label>
          );
        })}
      </RadioGroup>
    </fieldset>
  );
}
