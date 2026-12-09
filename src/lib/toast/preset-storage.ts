import { copyToastConfig, isToastPreset } from "@/lib/toast/validation";
import type { ToastPreset } from "@/types/toast";

export function parsePresets(raw: string | null): { presets: ToastPreset[]; warning: string | null } {
  if (raw === null) return { presets: [], warning: null };
  let entries: unknown;
  try { entries = JSON.parse(raw); } catch {
    return { presets: [], warning: "Saved presets could not be read. You can still create new presets." };
  }
  if (!Array.isArray(entries)) return { presets: [], warning: "Saved presets have an invalid format." };
  const presets: ToastPreset[] = [];
  const ids = new Set<string>();
  let skipped = false;
  for (const entry of entries) {
    let candidate: unknown = entry;
    if (typeof entry === "object" && entry !== null && typeof entry.config === "object" && entry.config !== null) {
      const config = entry.config as Record<string, unknown>;
      // Preserve valid reference-project presets, which used `duration` in milliseconds.
      candidate = { ...entry, config: { ...config, durationMs: config.durationMs ?? config.duration } };
    }
    if (!isToastPreset(candidate) || ids.has(candidate.id)) { skipped = true; continue; }
    ids.add(candidate.id);
    presets.push({ id: candidate.id, name: candidate.name.trim(), createdAt: candidate.createdAt,
      config: copyToastConfig(candidate.config) });
  }
  return { presets, warning: skipped ? "Some saved presets were invalid and were skipped." : null };
}
