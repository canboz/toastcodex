import type { LucideIcon } from "lucide-react";
import { CardDescription, CardHeader } from "@/components/ui/card";

export function PanelHeading({ icon: Icon, title, description, badge }: {
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
}) {
  return (
    <CardHeader className="border-b pb-4">
      <div className="flex items-center gap-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/10 bg-primary/6 text-primary"><Icon className="size-4" aria-hidden="true" /></span>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
          <CardDescription className="mt-1">{description}</CardDescription>
        </div>
        {badge && <span className="shrink-0 rounded-full border border-primary/15 bg-primary/5 px-2 py-0.5 text-[10px] font-medium text-primary">{badge}</span>}
      </div>
    </CardHeader>
  );
}
