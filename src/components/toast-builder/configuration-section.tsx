import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export function ConfigurationSection({ title, icon: Icon, children }: {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <fieldset className="min-w-0 space-y-3">
      <legend className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide text-muted-foreground">
        <Icon className="size-3.5" aria-hidden="true" />{title}
      </legend>
      {children}
    </fieldset>
  );
}
