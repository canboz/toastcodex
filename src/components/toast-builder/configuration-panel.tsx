import { SlidersHorizontal, TextCursorInput, Timer, Palette } from "lucide-react";
import { PanelHeading } from "./panel-heading";
import type { Dispatch } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ConfigurationSection } from "./configuration-section";
import { TOAST_ANIMATIONS, TOAST_POSITIONS } from "@/constants/toast";
import type { BuilderAction, ToastConfig } from "@/types/toast";
import { ColorField } from "./color-field";
import { ContentFields } from "./content-fields";
import { DisplayOptions } from "./display-options";
import { DurationControl } from "./duration-control";
import { OptionSelector } from "./option-selector";
import { ToastTypeSelector } from "./toast-type-selector";

function label(value: string) {
  return value.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ");
}

export function ConfigurationPanel({ config, dispatch }: {
  config: Readonly<ToastConfig>;
  dispatch: Dispatch<BuilderAction>;
}) {
  const update = (patch: Partial<Omit<ToastConfig, "type">>) => dispatch({ type: "config/update", patch });
  return (
    <Card className="min-w-0 gap-4">
      <PanelHeading icon={SlidersHorizontal} title="Configuration" description="Make every notification your own." />
      <CardContent className="space-y-4 [&>fieldset+fieldset]:border-t [&>fieldset+fieldset]:pt-4">
        <ConfigurationSection title="Content" icon={TextCursorInput}>
          <ToastTypeSelector value={config.type} onChange={(toastType) => dispatch({ type: "config/setType", toastType })} />
          <ContentFields config={config} onChange={update} />
        </ConfigurationSection>
        <ConfigurationSection title="Placement & timing" icon={Timer}>
          <DurationControl durationMs={config.durationMs} onDurationChange={(durationMs) => update({ durationMs })}
            onPersistenceChange={(persistent) => dispatch({ type: "config/setPersistence", persistent })} />
          <OptionSelector label="Position" value={config.position} onChange={(position) => update({ position })}
            options={TOAST_POSITIONS.map((position) => ({ value: position, label: label(position) }))} className="sm:grid-cols-3" />
        </ConfigurationSection>
        <ConfigurationSection title="Appearance" icon={Palette}>
          <div className="grid min-w-0 gap-3 sm:grid-cols-2">
            <ColorField label="Background" value={config.backgroundColor} onChange={(backgroundColor) => update({ backgroundColor })} />
            <ColorField label="Text color" value={config.textColor} onChange={(textColor) => update({ textColor })} />
          </div>
          <DisplayOptions config={config} onChange={update} />
          <OptionSelector label="Animation" value={config.animation} onChange={(animation) => update({ animation })}
            options={TOAST_ANIMATIONS.map((animation) => ({ value: animation, label: label(animation) }))} className="sm:grid-cols-3" />
        </ConfigurationSection>
      </CardContent>
    </Card>
  );
}
