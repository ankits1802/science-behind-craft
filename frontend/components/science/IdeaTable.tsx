import { ExplainerSentence } from "@/components/answer/ExplainerSentence";
import { CraftPhoto, photoLine } from "@/components/science/CraftPhoto";
import { SiteLink } from "@/components/ui/SiteLink";
import { craftHref } from "@/lib/atlasCollection";
import { COMPARED_MAX, ROW_PHRASES, ideaRows, type IdeaCraftView } from "@/lib/scienceView";

const COLUMN_REM = 14;

export function IdeaTable({ title, crafts, all }: { title: string; crafts: readonly IdeaCraftView[]; all: readonly IdeaCraftView[] }) {
  return (
    <div className="min-w-0 overflow-x-auto print:overflow-visible" role="region" aria-label="Crafts side by side" tabIndex={0} data-testid="science-table">
      <table className="w-full table-fixed border-collapse print:min-w-0!" style={{ minWidth: crafts.length > COMPARED_MAX ? `${crafts.length * COLUMN_REM}rem` : undefined }}>
        <caption className="sr-only">{title}, craft by craft</caption>
        <thead>
          <tr>
            {crafts.map((craft) => (
              <th key={craft.slug} scope="col" className="border-t border-ink-1 pt-3 pe-4 pb-4 text-start align-top font-normal">
                <CraftPhoto craft={craft} role="plate" />
                <SiteLink href={craftHref(craft)} className="mt-2 block font-reading text-h3 text-ink-1 hover:text-indigo hover:underline hover:underline-offset-3">
                  {craft.name}
                </SiteLink>
                <span className="block font-ui text-caption text-ink-3">{photoLine(craft)}</span>
              </th>
            ))}
          </tr>
        </thead>
        {ideaRows(all).map((row) => (
          <tbody key={row} data-row={row}>
            <tr>
              <th scope="rowgroup" colSpan={crafts.length} className="border-t border-rule pt-4 pb-1.5 text-start">
                <span className="sticky start-0 inline-block font-ui text-label font-semibold text-ink-2">{ROW_PHRASES[row]}</span>
              </th>
            </tr>
            <tr>
              {crafts.map((craft) => (
                <td key={craft.slug} className="pe-4 pb-5 align-top font-reading text-body-sm break-words text-ink-1">
                  {craft.cells[row]?.map((sentence) => (
                    <p key={sentence.id}>
                      <ExplainerSentence sentence={sentence} />
                    </p>
                  )) ?? <span className="font-ui text-label font-normal text-ink-3">No separate fact</span>}
                </td>
              ))}
            </tr>
          </tbody>
        ))}
      </table>
    </div>
  );
}
