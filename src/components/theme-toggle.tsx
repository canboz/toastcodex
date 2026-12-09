"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";

export function ThemeToggle() {
  const { theme, toggleTheme, warning } = useTheme();
  return (
    <div className="relative shrink-0">
      <Button
        variant="ghost"
        size="icon-lg"
        className="rounded-xl text-muted-foreground"
        onClick={toggleTheme}
        disabled={theme === null}
        aria-label={theme === null ? "Theme" : theme === "dark" ? "Light mode" : "Dark mode"}
        title={theme === null ? "Theme" : theme === "dark" ? "Light mode" : "Dark mode"}
      >
        {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
      </Button>
      {warning && <p role="status" className="absolute top-full right-0 z-50 mt-2 w-56 rounded-lg border bg-popover p-3 text-xs leading-relaxed text-popover-foreground shadow-sm">{warning}</p>}
    </div>
  );
}
