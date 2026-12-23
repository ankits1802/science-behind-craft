"use client";

import { PlayGlyph, Wave } from "@/components/sounds/Wave";
import { useSoundPlayer } from "@/components/sounds/useSoundPlayer";
import { SoundDetail } from "@/components/sounds/SoundDetail";
import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import { SiteLink } from "@/components/ui/SiteLink";
import { GENERATED_LABEL } from "@/lib/soundsClips";
import { RECORDED_LABEL } from "@/lib/soundsRecorded";
import type { Sound } from "@/lib/soundsView";
import { cn } from "@/lib/utils";

export const originLabel = (sound: Sound) => (sound.origin === "RECORDED" ? RECORDED_LABEL : GENERATED_LABEL);

function OriginLine({ sound, id }: { sound: Sound; id: string }) {
  const recorded = sound.origin === "RECORDED";
  return (
    <p id={id} className={cn("flex items-start gap-2 font-ui text-label", recorded ? "font-semibold text-ink-1" : "text-ink-2")} data-testid="sound-origin">
      <span aria-hidden="true" className={cn("mt-[0.3em] size-2.5 shrink-0 border border-ink-1", recorded ? "bg-ink-1" : "rounded-full border-dashed")} />
      {originLabel(sound)}
    </p>
  );
}

function Listen({ sound, place, describedBy }: { sound: Sound; place: string; describedBy: string }) {
  const { playing, failed, play, stop } = useSoundPlayer();
  const motion = useMotionAllowed();
  const own = playing?.sound.id === sound.id ? playing : null;
  const progress = own ? (motion ? own.progress : 1) : 0;
  return (
    <div className="grid gap-1">
      <noscript>
        <style>{".kv-sound-button{display:none}"}</style>
        <audio controls preload="none" className="w-full" aria-label={`${sound.title}. ${originLabel(sound)}`}>
          {sound.files.map((file) => (
            <source key={file.src} src={file.src} type={file.type} />
          ))}
        </audio>
      </noscript>
      <button
        type="button"
        className="kv-sound-button flex min-h-18 w-full min-w-0 items-center gap-3 rounded-control border border-rule-strong bg-sunk px-3 py-2 text-start hover:border-indigo"
        aria-label={`${own ? "Stop" : "Play"}: ${sound.title}, ${sound.craft.name}`}
        aria-describedby={describedBy}
        onClick={() => (own ? stop() : play(sound, place))}
        data-testid="sound-play"
        data-playing={own ? "" : undefined}
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-indigo text-indigo-on">
          <PlayGlyph playing={own !== null} />
        </span>
        <Wave peaks={sound.peaks} recorded={sound.origin === "RECORDED"} progress={progress} className="min-w-0 flex-1" />
        <span className="shrink-0 font-ui text-caption [font-variant-numeric:lining-nums_tabular-nums] text-ink-3">{sound.seconds} s</span>
      </button>
      <p role="status" className="font-ui text-label text-error">
        {failed === sound.id ? "This sound did not load. Press play again." : ""}
      </p>
    </div>
  );
}

export function SoundCard({ sound, place }: { sound: Sound; place: string }) {
  const originId = `origin-${sound.id}`;
  return (
    <li
      id={`sound-${sound.id}`}
      className={cn("grid min-w-0 content-start gap-3 rounded-card p-4", sound.origin === "RECORDED" ? "border-2 border-ink-1 bg-raised" : "border border-dashed border-rule-strong")}
      data-testid="sound"
      data-origin={sound.origin}
    >
      <OriginLine sound={sound} id={originId} />
      <div className="grid gap-1">
        <h3 className="font-headline text-h3 text-ink-1">{sound.title}</h3>
        <SiteLink href={sound.craft.href} className="kv-link justify-self-start font-ui text-ui pointer-coarse:min-h-11">
          {sound.craft.name}
        </SiteLink>
      </div>
      <Listen sound={sound} place={place} describedBy={originId} />
      <SoundDetail sound={sound} />
    </li>
  );
}
