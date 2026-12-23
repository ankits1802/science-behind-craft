import { PieceCrop } from "@/components/scans/PieceCrop";
import { SiteLink } from "@/components/ui/SiteLink";
import { A4_SHEET, SCANS, lineUp, scanHref, widthCm, type SizedScan } from "@/lib/scans";

const PX_PER_CM = 6;
const CAPTION = "w-full min-w-24 pt-2 text-center font-ui text-caption text-ink-2";

function Stand({ scan, deepest }: { scan: SizedScan; deepest: number }) {
  return (
    <li className="shrink-0">
      <SiteLink href={scanHref(scan.piece)} className="group flex h-full flex-col items-center">
        <span className="flex items-end border-b border-ink-3 px-3" style={{ height: deepest * PX_PER_CM }}>
          <span className="block" style={{ width: widthCm(scan) * PX_PER_CM }}>
            <PieceCrop piece={scan} eager />
          </span>
        </span>
        <span className={CAPTION} style={{ maxWidth: widthCm(scan) * PX_PER_CM + 24 }}>
          <span className="block text-indigo underline underline-offset-4">{scan.name}</span>
          {scan.size.cm} cm {scan.side}
        </span>
      </SiteLink>
    </li>
  );
}

function Sheet({ deepest }: { deepest: number }) {
  return (
    <li className="shrink-0">
      <div className="flex items-end border-b border-ink-3 px-3" style={{ height: deepest * PX_PER_CM }}>
        <div
          className="rounded-control border-2 border-ink-2 bg-raised"
          style={{ width: A4_SHEET.widthCm * PX_PER_CM, height: A4_SHEET.heightCm * PX_PER_CM }}
        />
      </div>
      <p className={`m-0 ${CAPTION}`}>A sheet of A4, 21 × 29.7 cm</p>
    </li>
  );
}

function Strip({ label, scans, sheet }: { label: string; scans: SizedScan[]; sheet?: boolean }) {
  const deepest = Math.max(...scans.map((scan) => scan.size.cm), sheet ? A4_SHEET.heightCm : 0);
  return (
    <div role="region" aria-label={label} tabIndex={0} className="min-w-0 overflow-x-auto pb-2">
      <ol className="m-0 flex w-max list-none items-stretch p-0">
        {sheet ? <Sheet deepest={deepest} /> : null}
        {scans.map((scan) => (
          <Stand key={scan.piece} scan={scan} deepest={deepest} />
        ))}
      </ol>
    </div>
  );
}

export function ScanLineUp() {
  const { standing, flat } = lineUp(SCANS);
  return (
    <section className="grid min-w-0 gap-4" data-testid="scan-line-up">
      <Strip label="The standing pieces on one line, to one scale" scans={standing} sheet />
      <p className="m-0 font-ui text-ui text-ink-2">
        These lie flat on a table, so they are seen from above, at the same scale.
      </p>
      <Strip label="The flat pieces, seen from above, to the same scale" scans={flat} />
    </section>
  );
}
