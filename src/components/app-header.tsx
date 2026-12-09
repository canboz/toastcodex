import { BellRing } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function AppHeader() {
  return (
    <header className="border-b border-border/70 bg-card/80">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-8">
        <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-linear-to-br from-primary/15 via-primary/10 to-primary/5 text-primary shadow-xs">
            <BellRing className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div className="min-w-0 space-y-0.5">
            <h1 className="text-base font-semibold tracking-tight sm:text-lg">Toast Builder</h1>
            <p className="max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Craft, preview, and export beautiful notifications.
            </p>
          </div>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
