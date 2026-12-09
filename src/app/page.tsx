import { ToastBuilder } from "@/components/toast-builder/toast-builder";
import { ThemeToggle } from "@/components/theme-toggle";
import { Layers2, SlidersHorizontal, ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-svh">
      <a href="#builder" className="sr-only z-50 rounded-md bg-primary p-3 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to builder</a>
      <header className="border-b bg-card/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm"><Layers2 className="size-4" aria-hidden="true" /></span>
            <span className="text-sm font-semibold tracking-tight">Toast Studio</span>
            <span className="hidden text-border sm:block">/</span>
            <span className="hidden text-xs text-muted-foreground sm:block">Developer tools</span>
          </div>
          <ThemeToggle />
        </div>
      </header>
    <main id="builder" className="mx-auto w-full max-w-7xl px-4 py-7 sm:px-8 sm:py-9">
      <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
        <p className="mb-3 flex items-center gap-2 text-xs text-muted-foreground"><SlidersHorizontal className="size-3.5" aria-hidden="true" />Workspace<ChevronRight className="size-3" aria-hidden="true" /><span className="text-foreground">Toast builder</span></p>
        <h1 className="text-3xl font-semibold tracking-[-0.04em]">Toast Builder</h1>
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">Small notifications. Thoughtfully crafted. Make every detail yours.</p>
        </div>
        <span className="rounded-full border bg-card px-3 py-1.5 text-xs text-muted-foreground">Design · Preview · Export</span>
      </div>
      <ToastBuilder />
      <footer className="mt-7 border-t pt-4 text-xs text-muted-foreground">Built for the details.</footer>
    </main>
    </div>
  );
}
