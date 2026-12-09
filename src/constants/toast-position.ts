import type { ToastPosition } from "@/types/toast";

/** Complete class names keep every position discoverable by Tailwind. */
export const TOAST_POSITION_CLASSES = {
  "top-left": "items-start justify-items-start",
  "top-center": "items-start justify-items-center",
  "top-right": "items-start justify-items-end",
  "bottom-left": "items-end justify-items-start",
  "bottom-center": "items-end justify-items-center",
  "bottom-right": "items-end justify-items-end",
} satisfies Record<ToastPosition, string>;
