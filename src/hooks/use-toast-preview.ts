"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { REDUCED_MOTION_QUERY, TOAST_ANIMATION_MS } from "@/constants/toast-animation";
import { copyToastConfig } from "@/lib/toast/copy-config";
import type { ToastConfig, ToastInstance } from "@/types/toast";

type Timer = ReturnType<typeof setTimeout>;
interface ToastTimers { auto?: Timer; transition?: Timer }

function prefersReducedMotion() {
  return typeof window.matchMedia === "function" && window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function useToasts() {
  const [toasts, setToasts] = useState<ToastInstance[]>([]);
  const instances = useRef(new Map<string, ToastInstance>());
  const timers = useRef(new Map<string, ToastTimers>());

  const publish = useCallback(() => setToasts([...instances.current.values()]), []);
  const cancelTimers = useCallback((id: string) => {
    const pending = timers.current.get(id);
    clearTimeout(pending?.auto);
    clearTimeout(pending?.transition);
    timers.current.delete(id);
  }, []);

  const remove = useCallback((id: string) => {
    cancelTimers(id);
    instances.current.delete(id);
    publish();
  }, [cancelTimers, publish]);

  const dismissToast = useCallback((id: string) => {
    const toast = instances.current.get(id);
    if (!toast || toast.phase === "exiting") return;
    cancelTimers(id);
    if (prefersReducedMotion()) {
      remove(id);
      return;
    }
    instances.current.set(id, { ...toast, phase: "exiting" });
    timers.current.set(id, { transition: setTimeout(() => remove(id), TOAST_ANIMATION_MS[toast.animation]) });
    publish();
  }, [cancelTimers, publish, remove]);

  const showToast = useCallback((config: Readonly<ToastConfig>) => {
    const id = crypto.randomUUID();
    const reducedMotion = prefersReducedMotion();
    const toast: ToastInstance = { ...copyToastConfig(config), id, phase: reducedMotion ? "visible" : "entering" };
    instances.current.set(id, toast);
    const pending: ToastTimers = {};
    timers.current.set(id, pending);
    if (!reducedMotion) {
      pending.transition = setTimeout(() => {
        const current = instances.current.get(id);
        if (current?.phase !== "entering") return;
        instances.current.set(id, { ...current, phase: "visible" });
        delete pending.transition;
        publish();
      }, TOAST_ANIMATION_MS[toast.animation]);
    }
    if (toast.durationMs > 0) pending.auto = setTimeout(() => dismissToast(id), toast.durationMs);
    publish();
    return id;
  }, [dismissToast, publish]);

  const clearToasts = useCallback(() => {
    for (const id of timers.current.keys()) cancelTimers(id);
    instances.current.clear();
    publish();
  }, [cancelTimers, publish]);

  useEffect(() => {
    const activeTimers = timers.current;
    const activeInstances = instances.current;
    const media = typeof window.matchMedia === "function" ? window.matchMedia(REDUCED_MOTION_QUERY) : undefined;
    const settleMotion = () => {
      if (!media?.matches) return;
      for (const [id, toast] of activeInstances) {
        if (toast.phase === "exiting") {
          cancelTimers(id);
          activeInstances.delete(id);
        } else if (toast.phase === "entering") {
          clearTimeout(activeTimers.get(id)?.transition);
          const pending = activeTimers.get(id);
          if (pending) delete pending.transition;
          activeInstances.set(id, { ...toast, phase: "visible" });
        }
      }
      publish();
    };
    media?.addEventListener("change", settleMotion);
    return () => {
      media?.removeEventListener("change", settleMotion);
      for (const pending of activeTimers.values()) {
        clearTimeout(pending.auto);
        clearTimeout(pending.transition);
      }
      activeTimers.clear();
      activeInstances.clear();
    };
  }, [cancelTimers, publish]);

  return { toasts, showToast, dismissToast, clearToasts };
}

export { useToasts as useToastPreview };
