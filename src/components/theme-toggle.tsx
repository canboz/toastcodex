"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";

export function ThemeToggle() {
  const { theme, toggleTheme, warning } = useTheme();
  return (
    <div className="space-y-2 sm:max-w-64">
      <Button variant="outline" onClick={toggleTheme} disabled={theme === null}>
        {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        {theme === null ? "Theme" : theme === "dark" ? "Light mode" : "Dark mode"}
      </Button>
      {warning && <p role="status" className="text-xs text-muted-foreground">{warning}</p>}
    </div>
  );
}
