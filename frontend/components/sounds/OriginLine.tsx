import { GENERATED_LABEL } from "@/lib/soundsClips";
import { RECORDED_LABEL } from "@/lib/soundsRecorded";
import type { Sound } from "@/lib/soundsView";
import { cn } from "@/lib/utils";

export const originLabel = (sound: Sound) => (sound.origin === "RECORDED" ? RECORDED_LABEL : GENERATED_LABEL);

export function OriginLine({ sound, id }: { sound: Sound; id: string }) {
  const recorded = sound.origin === "RECORDED";
  return (
    <p id={id} className={cn("flex items-start gap-2 font-ui text-label", recorded ? "font-semibold text-ink-1" : "text-ink-2")} data-testid="sound-origin">
      <span aria-hidden="true" className={cn("mt-[0.3em] size-2.5 shrink-0 border border-ink-1", recorded ? "bg-ink-1" : "rounded-full border-dashed")} />
      {originLabel(sound)}
    </p>
  );
}
