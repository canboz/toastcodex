import type { ToastType } from "@/types/toast";

export const TOAST_TYPE_STYLES = {
  success: "text-green-700 hover:border-green-400/70 hover:bg-green-500/5 has-data-checked:border-green-500 has-data-checked:bg-green-500/10 dark:text-green-400 dark:hover:border-green-400/60 dark:has-data-checked:border-green-400 dark:has-data-checked:bg-green-400/10",
  error: "text-red-700 hover:border-red-400/70 hover:bg-red-500/5 has-data-checked:border-red-500 has-data-checked:bg-red-500/10 dark:text-red-400 dark:hover:border-red-400/60 dark:has-data-checked:border-red-400 dark:has-data-checked:bg-red-400/10",
  warning: "text-amber-700 hover:border-amber-400/70 hover:bg-amber-500/5 has-data-checked:border-amber-500 has-data-checked:bg-amber-500/10 dark:text-amber-400 dark:hover:border-amber-400/60 dark:has-data-checked:border-amber-400 dark:has-data-checked:bg-amber-400/10",
  info: "text-blue-700 hover:border-blue-400/70 hover:bg-blue-500/5 has-data-checked:border-blue-500 has-data-checked:bg-blue-500/10 dark:text-blue-400 dark:hover:border-blue-400/60 dark:has-data-checked:border-blue-400 dark:has-data-checked:bg-blue-400/10",
} satisfies Record<ToastType, string>;
