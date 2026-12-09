"use client";

import { useEffect, useState } from "react";
import { SYSTEM_DARK_QUERY, THEME_STORAGE_KEY } from "@/constants/storage";
import { initializeTheme, type Theme } from "@/lib/theme";

export function useTheme() {
  const [theme, setTheme] = useState<Theme | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    let manual = false;
    const media = typeof matchMedia === "function" ? matchMedia(SYSTEM_DARK_QUERY) : undefined;
    const sync = () => {
      if (cancelled) return;
      initializeTheme(THEME_STORAGE_KEY, SYSTEM_DARK_QUERY);
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    };
    const systemChanged = () => { if (!manual) sync(); };
    const storageChanged = (event: StorageEvent) => { if (event.key === THEME_STORAGE_KEY || event.key === null) { manual = false; sync(); } };
    const manuallyChanged = () => { manual = true; };
    queueMicrotask(sync);
    media?.addEventListener("change", systemChanged);
    window.addEventListener("storage", storageChanged);
    window.addEventListener("toast-builder-theme-change", manuallyChanged);
    return () => {
      cancelled = true;
      media?.removeEventListener("change", systemChanged);
      window.removeEventListener("storage", storageChanged);
      window.removeEventListener("toast-builder-theme-change", manuallyChanged);
    };
  }, []);

  function toggleTheme() {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
    setTheme(next);
    window.dispatchEvent(new Event("toast-builder-theme-change"));
    try { localStorage.setItem(THEME_STORAGE_KEY, next); setWarning(null); }
    catch { setWarning("Theme changed for this visit. Your browser could not save the preference."); }
  }
  return { theme, toggleTheme, warning };
}
