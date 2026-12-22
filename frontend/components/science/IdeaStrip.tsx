import { CitationChips } from "@/components/answer/CitationContext";
import type { IdeaStripView, StripRow } from "@/lib/scienceView";
import type { MarkLine, SpanLine } from "@/lib/scienceViewIdeas";

const TICKS = 4;

function Cited({ entries }: { entries: StripRow<SpanLine | MarkLine>["entries"] }) {
  const citations = [...new Map(entries.flatMap((entry) => entry.sentence.citations).map((citation) => [citation.sourceId, citation])).values()];
  return <CitationChips citations={citations} />;
}

function Scale({ strip }: { strip: Extract<IdeaStripView, { form: "range" }> }) {
  const percent = (value: number) => `${(value / strip.max) * 100}%`;
  return (
    <div className="grid min-w-0 gap-3 px-3">
      <ul className="grid min-w-0 gap-3">
        {strip.rows.map((row) => (
          <li key={row.slug} className="grid min-w-0 gap-1">
            <p className="flex flex-wrap items-baseline justify-between gap-x-3 font-ui text-label font-normal text-ink-2">
              <span>{row.name}</span>
              <span className="font-semibold text-ink-1 tabular-nums lining-nums">
                {row.entries.map((entry) => entry.label).join(", ")}
                <Cited entries={row.entries} />
              </span>
            </p>
            <div className="relative h-4 border-b border-rule" aria-hidden>
              {row.entries.map((entry) =>
                entry.high > entry.low ? (
                  <span key={entry.claim} className="absolute top-1 h-0 border-t-8 border-ink-1" style={{ insetInlineStart: percent(entry.low), width: percent(entry.high - entry.low) }} />
                ) : (
                  <span key={entry.claim} className="absolute top-0 -ms-2 size-4 rounded-full border-8 border-ink-1" style={{ insetInlineStart: percent(entry.low) }} />
                )
              )}
            </div>
          </li>
        ))}
      </ul>
      <div className="relative h-4 font-ui text-caption text-ink-3 tabular-nums lining-nums" aria-hidden>
        {Array.from({ length: TICKS + 1 }, (_, tick) => (strip.max / TICKS) * tick).map((value) => (
          <span key={value} className="absolute top-0 flex w-0 justify-center" style={{ insetInlineStart: percent(value) }}>
            {value}
          </span>
        ))}
      </div>
      <p className="text-end font-ui text-caption text-ink-3">{strip.unit}</p>
    </div>
  );
}

function Marks({ strip }: { strip: Extract<IdeaStripView, { form: "marks" }> }) {
  return (
    <table className="w-full table-fixed border-collapse">
      <caption className="sr-only">{strip.title}, craft by craft</caption>
      <thead>
        <tr>
          <td className="w-2/5" />
          {strip.columns.map((column) => (
            <th key={column} scope="col" className="px-0.5 pb-2 text-center align-bottom font-ui text-caption font-normal break-words text-ink-2">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {strip.rows.map((row) => {
          const marked = new Set(row.entries.flatMap((entry) => entry.marks));
          const notes = row.entries.flatMap((entry) => entry.note ?? []);
          return (
            <tr key={row.slug} className="border-t border-rule">
              <th scope="row" className="py-2 pe-2 text-start align-middle font-ui text-label font-normal text-ink-1">
                {row.name}
                <Cited entries={row.entries} />
                {notes.length > 0 ? <span className="block text-ink-3">{notes.join(", ")}</span> : null}
              </th>
              {strip.columns.map((column) => (
                <td key={column} className="py-2 text-center align-middle">
                  {marked.has(column) ? <span className="inline-block size-4 rounded-full border-8 border-ink-1 align-middle" aria-hidden /> : null}
                  <span className="sr-only">{marked.has(column) ? "Yes" : "Not named"}</span>
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function IdeaStrip({ strip }: { strip: IdeaStripView }) {
  return (
    <section aria-labelledby="science-strip" className="grid min-w-0 content-start gap-3 border-t border-ink-1 pt-3" data-testid="science-strip">
      <h2 id="science-strip" className="font-reading text-h3 text-ink-1">
        {strip.title}
      </h2>
      {strip.form === "range" ? <Scale strip={strip} /> : <Marks strip={strip} />}
    </section>
  );
}
