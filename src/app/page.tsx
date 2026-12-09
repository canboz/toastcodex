import { ToastBuilder } from "@/components/toast-builder/toast-builder";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <main className="mx-auto min-h-svh w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Developer tools</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Toast Builder</h1>
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">Fine-tune your notifications, one detail at a time.</p>
        </div>
        <ThemeToggle />
      </header>
      <ToastBuilder />
    </main>
  );
}
