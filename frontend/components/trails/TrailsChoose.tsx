import type { ReactNode } from "react";

import { SiteLink } from "@/components/ui/SiteLink";
import { kmRange, madeRows, seasonRows, type TrailRow } from "@/lib/trailsIndex";
import { kmText, trailHref } from "@/lib/trailsView";

function TrailLinks({ rows }: { rows: readonly TrailRow[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1 font-ui text-ui">
      {rows.map(({ number, view }) => (
        <li key={view.slug}>
          <SiteLink href={trailHref(view.slug)} className="kv-link pointer-coarse:min-h-11">
            {number} {view.title}
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}

function Question({ ask, children }: { ask: string; children: ReactNode }) {
  return (
    <div className="grid min-w-0 content-start gap-2 border-t border-rule pt-4">
      <h3 className="font-reading text-h3 text-ink-1">{ask}</h3>
      {children}
    </div>
  );
}

function Far({ rows }: { rows: readonly TrailRow[] }) {
  const { least, most } = kmRange(rows);
  return <>{least === most ? kmText(least) : `from ${kmText(least)} to ${kmText(most)}`}</>;
}

const SAY = "font-reading text-body text-ink-2";

export function TrailsChoose({ rows }: { rows: readonly TrailRow[] }) {
  const local = rows.filter((row) => row.view.kind === "local");
  const ideas = rows.filter((row) => row.view.kind === "ideas");
  const seasons = seasonRows(rows);
  return (
    <section id="trails-choose" aria-labelledby="trails-choose-h" className="grid min-w-0 gap-6" data-testid="trails-choose">
      <h2 id="trails-choose-h" className="font-headline text-h2 text-ink-1">
        How to choose one
      </h2>
      <div className="grid min-w-0 gap-8 lg:grid-cols-2">
        {local.length > 0 ? (
          <Question ask="Do you want one place, known well?">
            <p className={SAY}>
              These keep to one district, and the towns lie close: <Far rows={local} /> in straight lines from first stop to last, by our sum.
            </p>
            <TrailLinks rows={local} />
          </Question>
        ) : null}
        {ideas.length > 0 ? (
          <Question ask="Or one idea, seen in several places?">
            <p className={SAY}>
              These set crafts from different states or districts side by side, <Far rows={ideas} /> apart in all, by our sum. They are for reading and comparing, not for a single journey.
            </p>
            <TrailLinks rows={ideas} />
          </Question>
        ) : null}
        <Question ask="What would you like to see made?">
          <dl className="grid min-w-0 gap-3">
            {madeRows(rows).map(({ made, rows: found }) => (
              <div key={made} className="grid min-w-0 gap-1 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4">
                <dt className="font-ui text-ui font-semibold text-ink-1">{made}</dt>
                <dd className="min-w-0">
                  <TrailLinks rows={found} />
                </dd>
              </div>
            ))}
          </dl>
        </Question>
        {seasons.length > 0 ? (
          <Question ask="Do you want to know what the weather does to the work?">
            <p className={SAY}>On these, every stop has a fact about its season. Every trail also has a year of heat and rain, month by month, for the districts it stops in.</p>
            <TrailLinks rows={seasons} />
          </Question>
        ) : null}
      </div>
    </section>
  );
}

const CELL = "py-2 pe-3 align-top";

export function TrailsNumbers({ rows }: { rows: readonly TrailRow[] }) {
  return (
    <section id="trails-numbers" aria-labelledby="trails-numbers-h" className="grid min-w-0 gap-4" data-testid="trails-numbers">
      <h2 id="trails-numbers-h" className="font-headline text-h2 text-ink-1">
        What each trail covers
      </h2>
      <p className="max-w-measure font-reading text-body text-ink-2">Distances are straight lines between the towns, by our sum from their positions. The wettest month is the one with the most rain when the stops&rsquo; monthly averages are added together, also by our sum.</p>
      <table className="w-full border-collapse font-ui text-label text-ink-1 [font-variant-numeric:lining-nums_tabular-nums]">
        <thead>
          <tr className="border-b border-ink-1 text-start text-caption text-ink-3">
            {["Trail", "In all", "Longest leg", "Wettest"].map((name) => (
              <th key={name} scope="col" className="py-2 pe-3 text-start align-bottom font-medium">
                {name}
              </th>
            ))}
            <th scope="col" className="hidden py-2 text-start align-bottom font-medium md:table-cell">
              States
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ number, view, longest, states, wettest }) => (
            <tr key={view.slug} className="border-b border-rule">
              <th scope="row" className={`${CELL} text-start font-medium`}>
                {number} {view.title}
              </th>
              <td className={CELL}>
                <span className="whitespace-nowrap">{kmText(view.totalKm)}</span>
              </td>
              <td className={CELL}>
                <span className="whitespace-nowrap">{kmText(longest.km)}</span>
                <span className="hidden text-ink-3 md:inline">
                  {" "}
                  {longest.from.town} to {longest.to.town}
                </span>
              </td>
              <td className={CELL}>{wettest}</td>
              <td className="hidden py-2 align-top md:table-cell">{states.join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
