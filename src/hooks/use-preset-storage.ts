"use client";

import { useEffect, useRef, useState, type Dispatch } from "react";
import { PRESETS_STORAGE_KEY } from "@/constants/storage";
import { parsePresets } from "@/lib/toast/preset-storage";
import type { BuilderAction, ToastPreset } from "@/types/toast";

export function usePresetStorage(presets: readonly ToastPreset[], dispatch: Dispatch<BuilderAction>) {
  const [status, setStatus] = useState({ ready: false, warning: null as string | null });
  const lastSaved = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const loaded = parsePresets(localStorage.getItem(PRESETS_STORAGE_KEY));
        lastSaved.current = JSON.stringify(loaded.presets);
        dispatch({ type: "presets/hydrate", presets: loaded.presets });
        setStatus({ ready: true, warning: loaded.warning });
      } catch {
        lastSaved.current = JSON.stringify([]);
        setStatus({ ready: true, warning: "Browser storage is unavailable. Presets will remain available for this visit." });
      }
    });
    return () => { cancelled = true; };
  }, [dispatch]);

  useEffect(() => {
    if (!status.ready) return;
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      const serialized = JSON.stringify(presets);
      if (serialized === lastSaved.current) return;
      try {
        localStorage.setItem(PRESETS_STORAGE_KEY, serialized);
        lastSaved.current = serialized;
        setStatus({ ready: true, warning: null });
      } catch {
        setStatus({ ready: true, warning: "Your changes could not be saved to browser storage. Presets are available for this visit." });
      }
    });
    return () => { cancelled = true; };
  }, [presets, status.ready]);

  return status;
}
