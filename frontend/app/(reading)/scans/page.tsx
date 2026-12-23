import type { Metadata } from "next";
import { connection } from "next/server";

import { CitedNotice } from "@/components/scans/CitedNotice";
import { CitedPart } from "@/components/scans/CitedPart";
import { ScanLimits } from "@/components/scans/ScanLimits";
import { ScanLineUp } from "@/components/scans/ScanLineUp";
import { ScanShelf } from "@/components/scans/ScanShelf";
import { ScanWays, WAYS_TITLE } from "@/components/scans/ScanWays";
import { arrivalOf } from "@/lib/arrival";
import { SCANS } from "@/lib/scans";
import { serverWays } from "@/lib/scansServer";

export const metadata: Metadata = {
  title: "Hold it in your room",
  description:
    "Put a craft piece scanned in 3D on your own table through a phone camera, " +
    "or turn it on any screen and see its estimated size."
};

const LINK = "text-indigo underline underline-offset-4 hover:text-indigo-hover";

function Contents() {
  return (
    <nav aria-label="Ways in" className="border-t border-rule pt-4 font-ui text-ui">
      <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
        <li>
          <a href="#crafts" className={LINK}>
            Every piece, by craft
          </a>
        </li>
        <li>
          <a href="#limits" className={LINK}>
            What a scan shows
          </a>
        </li>
        <li>
          <a href="#ways" className={LINK}>
            What each craft or material is like
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default async function ScansPage() {
  await connection();
  const cited = await arrivalOf(serverWays());
  return (
    <div className="grid min-w-0 gap-8 pb-section">
      <header className="grid gap-2 pt-4">
        <p className="kicker">{SCANS.length} pieces in 3D</p>
        <h1 className="m-0 font-headline text-h2 text-ink-1">Hold it in your room</h1>
        <p className="m-0 max-w-measure font-ui text-ui text-ink-2">
          Pick a piece and put it on your table through your phone’s camera, or turn it in 3D. Sizes are our
          estimates, drawn to one scale.
        </p>
      </header>
      <ScanLineUp />
      <Contents />
      <div id="crafts" className="scroll-mt-24">
        <ScanShelf />
      </div>
      <ScanLimits />
      <CitedPart
        arrival={cited}
        waiting={<CitedNotice id="ways" title={WAYS_TITLE} state="waiting" />}
        draw={(facts) => <ScanWays cited={facts} />}
      />
    </div>
  );
}
