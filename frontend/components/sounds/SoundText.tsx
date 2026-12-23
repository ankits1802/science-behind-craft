import { CitationChips } from "@/components/answer/CitationContext";
import { PlatePicture } from "@/components/editorial/Plate";
import type { GeneratedSound, RecordedSound, Sound } from "@/lib/soundsView";

function RecordedText({ sound }: { sound: RecordedSound }) {
  return (
    <div className="grid gap-2">
      <p className="font-reading text-body-sm text-ink-1">{sound.caption}</p>
      <p className="font-ui text-caption text-ink-3">
        <a href={sound.creditHref} className="kv-link pointer-coarse:min-h-11" target="_blank" rel="noopener noreferrer">
          {sound.credit}
        </a>
      </p>
    </div>
  );
}

function GeneratedText({ sound }: { sound: GeneratedSound }) {
  return (
    <div className="grid gap-3">
      <p className="font-reading text-body-sm text-ink-1" data-cite-host="" data-testid="sound-sentence">
        {sound.claim.text}
        <CitationChips citations={sound.claim.citations} />
      </p>
      {sound.photo ? (
        <figure className="flex min-w-0 items-start gap-3">
          <span className="block w-32 shrink-0 overflow-hidden rounded-plate border border-rule bg-raised">
            <PlatePicture alt={sound.photo.alt} sources={{ src: sound.photo.src, largest: sound.photo.src }} size={{ width: sound.photo.width, height: sound.photo.height }} className="aspect-square w-full object-contain" />
          </span>
          <figcaption className="grid min-w-0 gap-1 break-words font-ui text-caption text-ink-3">
            <span>{sound.photo.note}</span>
            <span data-testid="sound-photo-credit">Picture: {sound.photo.credit}</span>
          </figcaption>
        </figure>
      ) : null}
    </div>
  );
}

export function SoundText({ sound }: { sound: Sound }) {
  return (
    <div className="grid min-w-0 gap-2">
      <p className="font-ui text-label text-ink-2">
        <span className="kicker me-2">Tool</span>
        {sound.tool}
      </p>
      {sound.origin === "RECORDED" ? <RecordedText sound={sound} /> : <GeneratedText sound={sound} />}
    </div>
  );
}
