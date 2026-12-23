"use client";

import { OriginLine, originLabel } from "@/components/sounds/OriginLine";
import { SoundText } from "@/components/sounds/SoundText";
import { PlayGlyph } from "@/components/sounds/Wave";
import { useSoundPlayer } from "@/components/sounds/useSoundPlayer";
import { SiteLink } from "@/components/ui/SiteLink";
import type { Sound } from "@/lib/soundsView";
import { cn } from "@/lib/utils";

export function SoundRow({ sound }: { sound: Sound }) {
  const { playing, failed, toggle } = useSoundPlayer();
  const own = playing === sound.id;
  const originId = `origin-${sound.id}`;
  return (
    <li
      id={`sound-${sound.id}`}
      className={cn("grid min-w-0 grid-cols-[auto_minmax(0,1fr)] content-start gap-x-3 gap-y-1 border-s-2 py-2 ps-3", sound.origin === "RECORDED" ? "border-ink-1" : "border-dashed border-rule-strong")}
      data-testid="sound"
      data-origin={sound.origin}
    >
      <button
        type="button"
        className="kv-sound-script row-span-2 grid size-11 place-items-center self-start rounded-full border border-indigo text-indigo"
        aria-label={`${own ? "Stop" : "Play"}: ${sound.title}, ${sound.craft.name}`}
        aria-describedby={originId}
        onClick={() => toggle(sound)}
        data-testid="sound-play"
        data-playing={own ? "" : undefined}
      >
        <PlayGlyph playing={own} />
      </button>
      <p className="col-start-2 font-ui text-ui">
        <strong className="font-semibold text-ink-1">{sound.title}</strong>{" "}
        <SiteLink href={sound.craft.href} className="kv-link pointer-coarse:min-h-11">
          {sound.craft.name}
        </SiteLink>
      </p>
      <div className="col-start-2">
        <OriginLine sound={sound} id={originId} />
      </div>
      <noscript>
        <audio controls preload="none" className="col-span-2 w-full" aria-label={`${sound.title}. ${originLabel(sound)}`}>
          {sound.files.map((file) => (
            <source key={file.src} src={file.src} type={file.type} />
          ))}
        </audio>
      </noscript>
      <p role="alert" className="col-start-2 font-ui text-label text-error empty:hidden">
        {failed === sound.id ? "This sound did not load. Press play again." : ""}
      </p>
      <details className="col-start-2">
        <summary className="cursor-pointer font-ui text-label text-ink-2 pointer-coarse:min-h-11">The tool and the sentence</summary>
        <div className="pt-1">
          <SoundText sound={sound} />
        </div>
      </details>
    </li>
  );
}
