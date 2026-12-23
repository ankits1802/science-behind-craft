import { CitationChips } from "@/components/answer/CitationContext";
import { TrailLines } from "@/components/trails/TrailSentence";
import { stopAnchor } from "@/components/trails/TrailStep";
import type { TrailView } from "@/lib/trailsView";

const WHY = "trail-why";
const ASKS = "trail-asks";
const LEAVES = "trail-leaves";
export const SOURCES = "trail-sources";

function TrailContents({ view }: { view: TrailView }) {
  const places = [
    ...(view.why.length ? [{ href: WHY, label: "Why these belong together" }] : []),
    ...view.stops.map((stop, index) => ({ href: stopAnchor(index), label: `${index + 1} ${stop.town}` })),
    ...(view.asks.length ? [{ href: ASKS, label: "Side by side" }] : []),
    { href: "trail-year", label: "The year" },
    ...(view.leaves.length ? [{ href: LEAVES, label: "What it leaves out" }] : []),
    { href: SOURCES, label: "Sources" }
  ];
  return (
    <nav aria-label="On this trail" className="print:hidden">
      <ul className="flex flex-wrap gap-x-5 gap-y-1 font-ui text-ui">
        {places.map((place) => (
          <li key={place.href}>
            <a href={`#${place.href}`} className="kv-link pointer-coarse:min-h-11">
              {place.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function TrailWhy({ view }: { view: TrailView }) {
  return (
    <div className="kv-trail-why grid content-start gap-6">
      <TrailContents view={view} />
      {view.why.length ? (
        <section id={WHY} aria-labelledby={`${WHY}-h`} className="grid gap-3" data-testid="trail-why">
          <h2 id={`${WHY}-h`} className="font-reading text-h3 text-ink-1">
            Why these belong together
          </h2>
          <TrailLines lines={view.why} />
        </section>
      ) : null}
    </div>
  );
}

export function TrailAsks({ view }: { view: TrailView }) {
  return view.asks.length ? (
    <section id={ASKS} aria-labelledby={`${ASKS}-h`} className="grid min-w-0 gap-6 border-t border-ink-1 pt-6" data-testid="trail-asks">
      <h2 id={`${ASKS}-h`} className="font-headline text-h2 text-ink-1">
        The stops side by side
      </h2>
      <dl className="grid min-w-0 gap-6">
        {view.asks.map(({ ask, cells }) => (
          <div key={ask} className="kv-trail-ask">
            <dt className="font-ui text-ui font-semibold text-ink-1">{ask}</dt>
            {cells.map((cell, index) => (
              <dd key={view.stops[index].craft.slug} className="font-reading text-body-sm text-ink-1" data-cite-host="">
                <span className="block font-ui text-caption text-ink-3">
                  {index + 1} · {view.stops[index].town}
                </span>
                {cell.text}
                <CitationChips citations={cell.citations} />
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </section>
  ) : null;
}

export function TrailLeaves({ view }: { view: TrailView }) {
  return view.leaves.length ? (
    <section id={LEAVES} aria-labelledby={`${LEAVES}-h`} className="grid min-w-0 gap-3 border-t border-ink-1 pt-6" data-testid="trail-leaves">
      <h2 id={`${LEAVES}-h`} className="font-headline text-h2 text-ink-1">
        What this trail leaves out
      </h2>
      <TrailLines lines={view.leaves} className="text-body max-w-measure" />
    </section>
  ) : null;
}
