import { copyToastConfig } from "@/lib/toast/copy-config";
import type { ToastConfig } from "@/types/toast";

/** A standalone TypeScript configuration with inferred literal types. */
export function generateToastConfig(config: Readonly<ToastConfig>): string {
  return `export const toastConfig = ${JSON.stringify(copyToastConfig(config), null, 2)} as const;\n`;
}
