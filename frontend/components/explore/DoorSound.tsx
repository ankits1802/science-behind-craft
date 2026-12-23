"use client";

import { CircleAlert } from "lucide-react";

import { LiveWave } from "@/components/sounds/LiveWave";
import { OriginLine, originLabel } from "@/components/sounds/OriginLine";
import { SoundText } from "@/components/sounds/SoundText";
import { SoundPlayerProvider, useSoundPlayer } from "@/components/sounds/useSoundPlayer";
import { PlayGlyph } from "@/components/sounds/Wave";
import type { Sound } from "@/lib/soundsView";

const ORIGIN_ID = "explore-sound-origin";

function Player({ sound, place }: { sound: Sound; place: string }) {
  const { playing, failed, toggle } = useSoundPlayer();
  const own = playing === sound.id;
  return (
    <div className="grid min-w-0 gap-3" data-testid="explore-sound">
      <button
        type="button"
        className="kv-sound-script flex min-h-32 w-full min-w-0 items-center gap-4 rounded-control border border-rule-strong bg-raised px-4 text-start hover:border-indigo sm:min-h-40"
        aria-label={`${own ? "Stop" : "Play"}: ${sound.title}, ${place}`}
        aria-describedby={ORIGIN_ID}
        onClick={() => toggle(sound)}
        data-testid="explore-play"
        data-playing={own ? "" : undefined}
      >
        <span className="grid size-16 shrink-0 place-items-center rounded-full bg-indigo text-indigo-on">
          <PlayGlyph playing={own} />
        </span>
        <LiveWave peaks={sound.peaks} recorded={sound.origin === "RECORDED"} active={own} />
      </button>
      <noscript>
        <style>{".kv-sound-script{display:none}"}</style>
        <audio controls preload="none" className="w-full" aria-label={`${sound.title}. ${originLabel(sound)}`}>
          {sound.files.map((file) => (
            <source key={file.src} src={file.src} type={file.type} />
          ))}
        </audio>
      </noscript>
      <OriginLine sound={sound} id={ORIGIN_ID} />
      <p className="font-reading text-body text-ink-1">
        {sound.title}, {place}
      </p>
      <p role="status" className="sr-only">
        {own ? `Playing ${sound.title}, ${place}. ${originLabel(sound)}` : ""}
      </p>
      <p role="alert" className="flex items-start gap-1.5 font-ui text-label text-error empty:hidden">
        {failed === sound.id ? (
          <>
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
            This sound did not load. Press play again.
          </>
        ) : null}
      </p>
      <details>
        <summary className="cursor-pointer font-ui text-label text-ink-2 pointer-coarse:min-h-11">The tool and where the sound comes from</summary>
        <div className="pt-1">
          <SoundText sound={sound} />
        </div>
      </details>
    </div>
  );
}

export function DoorSound({ sound, place }: { sound: Sound; place: string }) {
  return (
    <SoundPlayerProvider first={sound.id}>
      <Player sound={sound} place={place} />
    </SoundPlayerProvider>
  );
}
