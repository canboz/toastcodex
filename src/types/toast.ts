export type ToastType = "success" | "error" | "warning" | "info";
export type ToastPosition =
  | "top-left" | "top-center" | "top-right"
  | "bottom-left" | "bottom-center" | "bottom-right";
export type ToastAnimation = "fade" | "slide" | "bounce";

export interface ToastConfig {
  type: ToastType;
  title: string;
  message: string;
  /** Milliseconds; zero disables automatic dismissal. */
  durationMs: number;
  position: ToastPosition;
  backgroundColor: string;
  textColor: string;
  showIcon: boolean;
  showCloseButton: boolean;
  animation: ToastAnimation;
}

export interface ToastInstance extends Readonly<ToastConfig> {
  readonly id: string;
  phase: "entering" | "visible" | "exiting";
}

export interface ToastPreset {
  readonly id: string;
  readonly name: string;
  readonly createdAt: string;
  readonly config: Readonly<ToastConfig>;
}

export interface BuilderState {
  readonly config: Readonly<ToastConfig>;
  readonly presets: readonly ToastPreset[];
}

export type BuilderAction =
  | { type: "config/update"; patch: Partial<Omit<ToastConfig, "type">> }
  | { type: "config/setType"; toastType: ToastType }
  | { type: "config/setPersistence"; persistent: boolean }
  | { type: "preset/save"; id: string; name: string; createdAt: string }
  | { type: "preset/apply"; id: string }
  | { type: "preset/delete"; id: string }
  | { type: "presets/hydrate"; presets: readonly ToastPreset[] };
