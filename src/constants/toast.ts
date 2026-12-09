import type { ToastAnimation, ToastConfig, ToastPosition, ToastType } from "@/types/toast";

export const TOAST_TYPES = ["success", "error", "warning", "info"] as const satisfies readonly ToastType[];
export const TOAST_POSITIONS = [
  "top-left", "top-center", "top-right",
  "bottom-left", "bottom-center", "bottom-right",
] as const satisfies readonly ToastPosition[];
export const TOAST_ANIMATIONS = ["fade", "slide", "bounce"] as const satisfies readonly ToastAnimation[];

export const TOAST_COLORS = Object.freeze({
  success: "#22c55e", error: "#ef4444", warning: "#f59e0b", info: "#3b82f6",
} satisfies Record<ToastType, string>);

export const DURATION = Object.freeze({ min: 1000, max: 10000, step: 500, default: 3000 });

export const DEFAULT_TOAST_CONFIG: Readonly<ToastConfig> = Object.freeze({
  type: "success",
  title: "Success!",
  message: "Your changes have been saved successfully.",
  durationMs: DURATION.default,
  position: "top-right",
  backgroundColor: TOAST_COLORS.success,
  textColor: "#FFFFFF",
  showIcon: true,
  showCloseButton: true,
  animation: "slide",
});
