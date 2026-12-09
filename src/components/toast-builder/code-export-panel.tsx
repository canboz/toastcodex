import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { useCopyCode } from "@/hooks/use-copy-code";
import { generateToastConfig } from "@/lib/toast/code-export";
import type { ToastConfig } from "@/types/toast";

export function CodeExportPanel({ config }: { config: Readonly<ToastConfig> }) {
  const code = generateToastConfig(config);
  const { copy, feedback } = useCopyCode();
  return (
    <Card className="min-w-0">
      <CardHeader>
        <h2 className="text-lg font-semibold">Code export</h2>
        <CardDescription>Copy your current toast configuration.</CardDescription>
      </CardHeader>
      <CardContent className="min-w-0 space-y-4">
        <p className="font-mono text-xs text-muted-foreground">toast.config.ts</p>
        <pre tabIndex={0} aria-label="toast.config.ts source" className="max-h-96 min-w-0 overflow-auto rounded-lg border bg-muted/40 p-4 text-xs leading-relaxed focus-visible:outline-2 focus-visible:outline-ring"><code>{code}</code></pre>
        <Button variant="outline" onClick={() => void copy(code, "toast.config.ts")}><Copy aria-hidden="true" />Copy configuration</Button>
        {feedback && <p role="status" className="text-sm text-muted-foreground">{feedback}</p>}
      </CardContent>
    </Card>
  );
}
