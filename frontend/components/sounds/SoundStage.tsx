"use client";

import { LiveWave } from "@/components/sounds/LiveWave";
import { OriginLine, originLabel } from "@/components/sounds/OriginLine";
import { PIN_KEY } from "@/components/sounds/SoundsHeader";
import { SoundText } from "@/components/sounds/SoundText";
import { PlayGlyph } from "@/components/sounds/Wave";
import { useSoundPlayer } from "@/components/sounds/useSoundPlayer";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { Button } from "@/components/ui/button";
import { SiteLink } from "@/components/ui/SiteLink";
import { steppedSound, type SoundsView } from "@/lib/soundsView";

export function SoundStage({ view }: { view: SoundsView }) {
  const { selected, playing, failed, play, toggle } = useSoundPlayer();
  const { sound, place, number, count } = steppedSound(view, selected, 0);
  const own = playing === sound.id;
  return (
    <section aria-label="Player" className="kv-sound-script grid min-w-0 gap-3 rounded-card border border-rule-strong bg-raised p-3 sm:p-5" data-testid="sound-stage" data-origin={sound.origin}>
      <OriginLine sound={sound} id="stage-origin" />
      <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3">
        <h2 className="font-headline text-h3 text-ink-1">{sound.title}</h2>
        <p className="font-ui text-caption [font-variant-numeric:lining-nums_tabular-nums] text-ink-3">
          {place.name}, {number} of {count}
        </p>
      </div>
      <button
        type="button"
        className="flex min-h-20 w-full min-w-0 items-center gap-3 rounded-control border border-rule-strong bg-sunk px-3 text-start hover:border-indigo"
        aria-label={`${own ? "Stop" : "Play"}: ${sound.title}, ${place.name}`}
        aria-describedby="stage-origin"
        onClick={() => toggle(sound)}
        data-testid="stage-play"
        data-playing={own ? "" : undefined}
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-indigo text-indigo-on">
          <PlayGlyph playing={own} />
        </span>
        <LiveWave peaks={sound.peaks} recorded={sound.origin === "RECORDED"} active={own} />
      </button>
      <ActionGroup>
        <Button variant="quiet" size="sm" onClick={() => play(steppedSound(view, sound.id, -1).sound)}>
          Previous sound
        </Button>
        <Button variant="quiet" size="sm" onClick={() => play(steppedSound(view, sound.id, 1).sound)}>
          Next sound
        </Button>
      </ActionGroup>
      <p className="font-ui text-caption text-ink-2 sm:hidden">{PIN_KEY}</p>
      <p role="status" className="sr-only">
        {own ? `Playing ${sound.title}, ${place.name}. ${originLabel(sound)}` : ""}
      </p>
      <p role="alert" className="font-ui text-label text-error">
        {failed === sound.id ? "This sound did not load. Press play again." : ""}
      </p>
      <SoundText sound={sound} />
      <SiteLink href={sound.craft.href} className="kv-link justify-self-start font-ui text-ui pointer-coarse:min-h-11">
        {sound.craft.name}
      </SiteLink>
    </section>
  );
}
