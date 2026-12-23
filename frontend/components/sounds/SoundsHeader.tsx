import { Wave } from "@/components/sounds/Wave";
import { SOUND_PEAKS } from "@/lib/soundPeaks";
import { GENERATED_LABEL } from "@/lib/soundsClips";
import { RECORDED_LABEL } from "@/lib/soundsRecorded";
import type { SoundsView } from "@/lib/soundsView";

const counted = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

export function SoundsHeader({ view }: { view: SoundsView }) {
  return (
    <header className="grid gap-4 pt-6">
      <p className="kicker">
        {counted(view.places.length, "place", "places")} · {counted(view.recorded, "recording", "recordings")} · {counted(view.generated, "generated sound", "generated sounds")}
      </p>
      <h1 className="max-w-[18ch] font-headline text-h1 text-ink-1">Sounds of the workshop</h1>
      <p className="max-w-[54ch] font-reading text-lede text-ink-2">
        Press a place on the map and listen to its craft. Beside each sound are the tool and the cited sentence it was made from. Nothing plays until you press it.
      </p>
      <ul className="grid gap-3 font-ui text-label text-ink-2 sm:grid-cols-2 sm:max-w-[40rem]" aria-label="The two kinds of sound">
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
    </header>
  );
}
