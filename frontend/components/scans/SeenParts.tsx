import { PieceCrop } from "@/components/scans/PieceCrop";
import { SIDES, type PieceReading, type SeenPart } from "@/lib/pieceReadings";
import type { Scan } from "@/lib/scans";

const NUMBER =
  "grid size-6 shrink-0 place-items-center rounded-full bg-ink-1 font-ui text-caption font-semibold text-ground";

const TALLEST_REM = 26;

type Pinned = SeenPart & { pin: readonly [number, number] };

const isPinned = (part: SeenPart): part is Pinned => part.pin !== undefined;

function PinnedPicture({ scan, pinned }: { scan: Scan; pinned: readonly Pinned[] }) {
  const [, , width, height] = scan.crop;
  return (
    <figure className="m-0 grid content-start gap-2" data-testid="seen-figure">
      <div className="rounded-plate bg-sunk p-4">
        <div className="relative mx-auto" dir="ltr" style={{ maxWidth: `${(TALLEST_REM * width) / height}rem` }}>
          <PieceCrop piece={scan} />
          {pinned.map((part, index) => (
            <span
              key={part.title}
              aria-hidden="true"
              className={`${NUMBER} absolute -translate-x-1/2 -translate-y-1/2 outline-2 outline-ground`}
              style={{ insetInlineStart: `${part.pin[0] * 100}%`, top: `${part.pin[1] * 100}%` }}
            >
              {index + 1}
            </span>
          ))}
        </div>
      </div>
      <figcaption className="font-ui text-caption text-ink-3">
        {scan.name}, from the scan. The numbers match the list.
      </figcaption>
    </figure>
  );
}

function Part({ part, number }: { part: SeenPart; number: number }) {
  return (
    <li className="flex gap-3">
      {number > 0 ? <span className={NUMBER}>{number}</span> : null}
      <span className="font-reading text-body text-ink-1">
        <strong className="font-semibold">{part.title}.</strong> {part.text}
      </span>
    </li>
  );
}

export function SeenParts({ scan, reading }: { scan: Scan; reading: PieceReading }) {
  const pinned = reading.parts.filter(isPinned);
  const sides = SIDES.map(({ side, title }) => ({
    title,
    parts: reading.parts.filter((part) => part.side === side)
  })).filter(({ parts }) => parts.length > 0);
  return (
    <section
      id="look"
      aria-labelledby="look-title"
      className="grid min-w-0 scroll-mt-24 gap-4"
      data-testid="seen-parts"
    >
      <h2 id="look-title" className="m-0 font-headline text-h2 text-ink-1">
        What to look for as you turn it
      </h2>
      {reading.seen.map((line) => (
        <p key={line} className="m-0 max-w-measure font-reading text-body text-ink-1">
          {line}
        </p>
      ))}
      <div className={pinned.length > 0 ? "grid min-w-0 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : "grid"}>
        {pinned.length > 0 ? <PinnedPicture scan={scan} pinned={pinned} /> : null}
        <div className="grid min-w-0 content-start gap-4">
          {sides.map(({ title, parts }) => (
            <div key={title} className="grid gap-2">
              <h3 className="m-0 font-ui text-ui font-semibold text-ink-2">{title}</h3>
              <ul className="m-0 grid max-w-measure list-none gap-3 p-0">
                {parts.map((part) => (
                  <Part key={part.title} part={part} number={isPinned(part) ? pinned.indexOf(part) + 1 : 0} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <p className="m-0 max-w-measure font-reading text-body text-ink-1">
        This is our own description of the scan. Drag the piece above to turn it, or use the arrow keys.
      </p>
    </section>
  );
}
