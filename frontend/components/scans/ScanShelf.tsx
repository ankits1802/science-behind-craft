import { PieceCrop } from "@/components/scans/PieceCrop";
import { SiteLink } from "@/components/ui/SiteLink";
import { BANK_CARD, SCANS, SHELF_CELL_CM, scanHref, widthCm, type Scan } from "@/lib/scans";
import { sizeSentence } from "@/lib/scansSizes";

const share = (cm: number, of: number) => `${(cm / of) * 100}%`;

function Cell({ scan }: { scan: Scan }) {
  return (
    <li className="min-w-0">
      <SiteLink href={scanHref(scan.piece)} className="group grid gap-2">
        <span
          className="relative flex items-end justify-center rounded-plate bg-rule"
          style={{ aspectRatio: `${SHELF_CELL_CM.width} / ${SHELF_CELL_CM.height}` }}
        >
          <span
            className="block"
            style={{ width: share(Math.min(widthCm(scan), SHELF_CELL_CM.width), SHELF_CELL_CM.width) }}
          >
            <PieceCrop piece={scan} />
          </span>
          <span
            aria-hidden
            className="absolute bottom-0 start-1 rounded-plate border border-ink-2 bg-raised"
            style={{
              width: share(BANK_CARD.widthCm, SHELF_CELL_CM.width),
              aspectRatio: `${BANK_CARD.widthCm} / ${BANK_CARD.heightCm}`
            }}
          />
        </span>
        <span className="font-reading text-body-sm text-indigo underline underline-offset-4 group-hover:text-indigo-hover">
          {scan.name}
        </span>
        <span className="font-ui text-label text-ink-2">{sizeSentence(scan.size)}</span>
      </SiteLink>
    </li>
  );
}

export function ScanShelf() {
  return (
    <ul
      className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-8 p-0 md:grid-cols-3 lg:grid-cols-4"
      data-testid="scan-shelf"
    >
      {SCANS.map((scan) => (
        <Cell key={scan.piece} scan={scan} />
      ))}
    </ul>
  );
}
