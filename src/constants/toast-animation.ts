import type { ToastAnimation } from "@/types/toast";

export const TOAST_ANIMATION_MS = {
  fade: 400,
  slide: 400,
  bounce: 500,
} satisfies Record<ToastAnimation, number>;

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
