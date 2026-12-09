import type { ToastConfig } from "@/types/toast";

export function copyToastConfig(config: Readonly<ToastConfig>): ToastConfig {
  return {
    type: config.type, title: config.title, message: config.message,
    durationMs: config.durationMs, position: config.position,
    backgroundColor: config.backgroundColor, textColor: config.textColor,
    showIcon: config.showIcon, showCloseButton: config.showCloseButton,
    animation: config.animation,
  };
}
