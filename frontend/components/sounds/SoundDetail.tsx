import { CitationChips } from "@/components/answer/CitationContext";
import { PlatePicture } from "@/components/editorial/Plate";
import type { Sound, SoundPhoto } from "@/lib/soundsView";

function Tool({ name, photo }: { name: string; photo: SoundPhoto | null }) {
  return (
    <figure className="flex min-w-0 items-center gap-3">
      {photo ? (
        <span className="block w-20 shrink-0 overflow-hidden rounded-plate border border-rule bg-raised">
          <PlatePicture alt={photo.alt} sources={{ src: photo.src, largest: photo.src }} size={{ width: photo.width, height: photo.height }} className="aspect-square w-full object-contain" />
        </span>
      ) : null}
      <figcaption className="grid min-w-0 font-ui">
        <span className="kicker">Tool</span>
        <span className="text-ui text-ink-1">{name}</span>
        {photo ? <span className="break-words text-caption text-ink-3">Workshop photograph: {photo.credit}</span> : null}
      </figcaption>
    </figure>
  );
}

export function SoundDetail({ sound }: { sound: Sound }) {
  if (sound.origin === "RECORDED") {
    return (
      <div className="grid gap-2">
        <Tool name={sound.tool} photo={null} />
        <p className="font-reading text-body-sm text-ink-1">{sound.caption}</p>
        <p className="font-ui text-caption text-ink-3">
          <a href={sound.creditHref} className="kv-link pointer-coarse:min-h-11" target="_blank" rel="noopener noreferrer">
            {sound.credit}
          </a>
        </p>
      </div>
    );
  }
  return (
    <div className="grid gap-3">
      <Tool name={sound.tool} photo={sound.photo} />
      <p className="font-reading text-body-sm text-ink-1" data-cite-host="" data-testid="sound-sentence">
        {sound.claim.text}
        <CitationChips citations={sound.claim.citations} />
      </p>
    </div>
  );
}
