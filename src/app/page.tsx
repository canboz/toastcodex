import { ToastBuilder } from "@/components/toast-builder/toast-builder";
import { AppHeader } from "@/components/app-header";

export default function Home() {
  return (
    <div className="min-h-svh">
      <a href="#builder" className="sr-only z-50 rounded-md bg-primary p-3 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to builder</a>
      <AppHeader />
      <main id="builder" className="mx-auto w-full max-w-7xl px-4 py-7 sm:px-8 sm:py-9">
        <ToastBuilder />
        <footer className="mt-7 border-t pt-4 text-xs text-muted-foreground">Built for the details.</footer>
      </main>
    </div>
  );
}
