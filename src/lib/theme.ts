import { SYSTEM_DARK_QUERY, THEME_STORAGE_KEY } from "@/constants/storage";

export type Theme = "light" | "dark";

/** Self-contained so the exact same initializer can run before hydration. */
export function initializeTheme(storageKey: string, systemQuery: string) {
  let saved: string | null = null;
  try { saved = localStorage.getItem(storageKey); } catch { /* Use the system preference. */ }
  const dark = saved === "dark" || (saved !== "light" && typeof matchMedia === "function" && matchMedia(systemQuery).matches);
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
}

export const THEME_INITIALIZER = `(${initializeTheme.toString()})(${JSON.stringify(THEME_STORAGE_KEY)},${JSON.stringify(SYSTEM_DARK_QUERY)});`;
