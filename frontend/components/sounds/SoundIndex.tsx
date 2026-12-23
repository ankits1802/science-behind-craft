import { VoiceItem } from "@/components/craft/ArtisanWords";
import { SoundRow } from "@/components/sounds/SoundRow";
import { Wave } from "@/components/sounds/Wave";
import { SOUND_PEAKS } from "@/lib/soundPeaks";
import { GENERATED_LABEL } from "@/lib/soundsClips";
import { RECORDED_LABEL } from "@/lib/soundsRecorded";
import { placeAnchor, type SoundPlace } from "@/lib/soundsView";

function Key() {
  return (
    <ul className="grid gap-3 font-ui text-label text-ink-2 sm:max-w-[40rem] sm:grid-cols-2" aria-label="The two kinds of sound">
      <li className="grid content-start gap-1">
        <Wave peaks={SOUND_PEAKS["nizamabad-plate"]} recorded className="h-7" />
        <span>
          <strong className="text-ink-1">{RECORDED_LABEL}</strong>, filled: taken in a real workshop.
        </span>
      </li>
      <li className="grid content-start gap-1">
        <Wave peaks={SOUND_PEAKS["konark-chisel-split"]} recorded={false} className="h-7" />
        <span>
          Hollow: <strong className="text-ink-1">{GENERATED_LABEL}</strong>.
        </span>
      </li>
    </ul>
  );
}

function Place({ place, number }: { place: SoundPlace; number: number }) {
  const heading = `${placeAnchor(place.key)}-h`;
  return (
    <section id={placeAnchor(place.key)} aria-labelledby={heading} className="grid min-w-0 scroll-mt-20 content-start gap-2 border-t border-ink-1 pt-3" data-testid="sound-place">
      <header className="grid gap-0.5">
        <h3 id={heading} className="font-headline text-h3 text-ink-1">
          <span className="me-2 text-ink-3 [font-variant-numeric:lining-nums]">{number}</span>
          {place.name}
        </h3>
        <p className="font-ui text-caption text-ink-3">{place.region}</p>
      </header>
      <ul className="grid min-w-0 gap-2">
        {place.sounds.map((sound) => (
          <SoundRow key={sound.id} sound={sound} />
        ))}
      </ul>
      {place.words.length > 0 ? (
        <div className="grid">
          <p className="kicker">In a maker&rsquo;s words</p>
          <ul>
            {place.words.map((voice) => (
              <VoiceItem key={voice.itemId} voice={voice} />
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

export function SoundIndex({ places }: { places: readonly SoundPlace[] }) {
  return (
    <section aria-labelledby="every-sound" className="grid min-w-0 gap-4">
      <h2 id="every-sound" className="font-headline text-h2 text-ink-1">
        Every sound
      </h2>
      <Key />
      <div className="grid min-w-0 gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        {places.map((place, index) => (
          <Place key={place.key} place={place} number={index + 1} />
        ))}
      </div>
    </section>
  );
}
