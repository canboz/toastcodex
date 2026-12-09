import type { ReactNode } from "react";
import { LockKeyhole } from "lucide-react";

export function PreviewBrowser({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
      <div aria-hidden="true" className="flex items-center gap-3 border-b bg-muted/60 px-3 py-2.5">
        <div className="flex shrink-0 gap-1.5">
          <span className="size-2.5 rounded-full bg-red-400 ring-1 ring-red-500/20" />
          <span className="size-2.5 rounded-full bg-amber-400 ring-1 ring-amber-500/20" />
          <span className="size-2.5 rounded-full bg-green-400 ring-1 ring-green-500/20" />
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md border border-border/60 bg-background/80 px-2 py-1 text-[11px] text-muted-foreground shadow-xs">
          <LockKeyhole className="size-3" />
          <span>preview.local</span>
        </div>
        <span className="hidden w-10 sm:block" />
      </div>
      {children}
    </div>
  );
}
