import { useId } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import type { ToastConfig } from "@/types/toast";

export function ContentFields({ config, onChange }: {
  config: Readonly<ToastConfig>;
  onChange: (patch: Partial<ToastConfig>) => void;
}) {
  const id = useId();
  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-title`}>Title</Label>
        <Input id={`${id}-title`} value={config.title} placeholder="Enter title…" className="h-9 rounded-lg"
          onChange={(event) => onChange({ title: event.target.value })} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-message`}>Message</Label>
        <Textarea id={`${id}-message`} value={config.message} placeholder="Enter message…" rows={2}
          className="min-h-18 resize-y rounded-lg" onChange={(event) => onChange({ message: event.target.value })} />
      </div>
    </div>
  );
}
