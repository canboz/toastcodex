import { Bookmark } from "lucide-react";
import { PanelHeading } from "./panel-heading";
import { useId, useRef, useState, type Dispatch, type FormEvent } from "react";
import { Save, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { BuilderAction, ToastPreset } from "@/types/toast";

export function PresetManager({ presets, dispatch, ready, warning }: {
  presets: readonly ToastPreset[];
  dispatch: Dispatch<BuilderAction>;
  ready: boolean;
  warning: string | null;
}) {
  const id = useId();
  const [name, setName] = useState("");
  const [error, setError] = useState(false);
  const nameInput = useRef<HTMLInputElement>(null);
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready) return;
    if (!name.trim()) { setError(true); return; }
    dispatch({ type: "preset/save", id: crypto.randomUUID(), name: name.trim(), createdAt: new Date().toISOString() });
    setName("");
    setError(false);
  }
  return (
    <Card className="min-w-0">
      <PanelHeading icon={Bookmark} title="Saved presets" description="Keep your favorite configurations in this browser." />
      <CardContent className="space-y-4">
        {warning && <p role="status" className="text-sm text-muted-foreground">{warning}</p>}
        {!ready ? <p className="text-sm text-muted-foreground">Loading presets…</p> : presets.length === 0 ? (
          <p className="rounded-lg border border-dashed bg-background/70 px-6 py-8 text-center text-sm text-muted-foreground">No presets saved yet.</p>
        ) : (
          <ul className="space-y-2" aria-label="Saved presets">
            {presets.map((preset) => (
              <li key={preset.id} className="flex min-w-0 items-center gap-2 rounded-lg border p-2">
                <Button variant="ghost" className="h-auto min-h-10 min-w-0 flex-1 justify-start whitespace-normal text-left"
                  onClick={() => dispatch({ type: "preset/apply", id: preset.id })} aria-label={`Apply preset ${preset.name}`}>
                  <span aria-hidden="true" className="size-3 shrink-0 rounded-full border" style={{ backgroundColor: preset.config.backgroundColor }} />
                  <span className="min-w-0 wrap-anywhere">{preset.name}</span>
                </Button>
                <Button variant="ghost" size="icon" aria-label={`Delete preset ${preset.name}`}
                  onClick={() => {
                    dispatch({ type: "preset/delete", id: preset.id });
                    nameInput.current?.focus();
                  }}><Trash2 aria-hidden="true" /></Button>
              </li>
            ))}
          </ul>
        )}
        <form onSubmit={save} className="space-y-2">
          <Label htmlFor={id}>Preset name</Label>
          <div className="flex min-w-0 flex-wrap gap-2">
            <Input ref={nameInput} id={id} value={name} disabled={!ready} onChange={(event) => { setName(event.target.value); setError(false); }}
              placeholder="My notification" aria-invalid={error} aria-describedby={error ? `${id}-error` : undefined} className="h-10 min-w-0 flex-1 basis-40" />
            <Button type="submit" disabled={!ready} className="h-10"><Save aria-hidden="true" />Save preset</Button>
          </div>
          {error && <p id={`${id}-error`} role="alert" className="text-sm text-destructive">Enter a preset name.</p>}
        </form>
      </CardContent>
    </Card>
  );
}
