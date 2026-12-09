import { DURATION, TOAST_ANIMATIONS, TOAST_POSITIONS, TOAST_TYPES } from "@/constants/toast";
import type { ToastConfig, ToastPreset } from "@/types/toast";

export function isHexColor(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
}

export function isToastConfig(value: unknown): value is ToastConfig {
  if (typeof value !== "object" || value === null) return false;
  const config = value as Record<string, unknown>;
  return TOAST_TYPES.some((type) => type === config.type)
    && typeof config.title === "string"
    && typeof config.message === "string"
    && typeof config.durationMs === "number"
    && (config.durationMs === 0 || (
      Number.isInteger(config.durationMs)
      && config.durationMs >= DURATION.min
      && config.durationMs <= DURATION.max
      && (config.durationMs - DURATION.min) % DURATION.step === 0
    ))
    && TOAST_POSITIONS.some((position) => position === config.position)
    && isHexColor(config.backgroundColor)
    && isHexColor(config.textColor)
    && typeof config.showIcon === "boolean"
    && typeof config.showCloseButton === "boolean"
    && TOAST_ANIMATIONS.some((animation) => animation === config.animation);
}

/** Select only public fields; storage metadata must never become configuration. */
export function copyToastConfig(config: Readonly<ToastConfig>): ToastConfig {
  return {
    type: config.type, title: config.title, message: config.message,
    durationMs: config.durationMs, position: config.position,
    backgroundColor: config.backgroundColor, textColor: config.textColor,
    showIcon: config.showIcon, showCloseButton: config.showCloseButton,
    animation: config.animation,
  };
}

export function isToastPreset(value: unknown): value is ToastPreset {
  if (typeof value !== "object" || value === null) return false;
  const preset = value as Record<string, unknown>;
  return typeof preset.id === "string" && preset.id.trim().length > 0
    && typeof preset.name === "string" && preset.name.trim().length > 0
    && typeof preset.createdAt === "string" && Number.isFinite(Date.parse(preset.createdAt))
    && isToastConfig(preset.config);
}
