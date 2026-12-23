"use client";

import { originLabel } from "@/components/sounds/SoundCard";
import { PlayGlyph } from "@/components/sounds/Wave";
import { useSoundPlayer } from "@/components/sounds/useSoundPlayer";
import { Button } from "@/components/ui/button";

export function PlayingBar() {
  const { playing, stop } = useSoundPlayer();
  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 bottom-0 z-sticky flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] print:hidden">
      {playing ? (
        <div className="pointer-events-auto flex w-full max-w-[40rem] items-center gap-3 rounded-card border border-rule-strong bg-raised p-3 shadow-pop" data-testid="sounds-playing">
          <p className="grid min-w-0 flex-1 font-ui">
            <span className="text-ui font-semibold text-ink-1">
              {playing.sound.title}, {playing.place}
            </span>
            <span className="text-label text-ink-2">{originLabel(playing.sound)}</span>
          </p>
          <Button variant="quiet" size="sm" onClick={stop}>
            <PlayGlyph playing />
            Stop
          </Button>
        </div>
      ) : null}
    </div>
  );
}
