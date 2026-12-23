import type { Metadata } from "next";

import { ScanShelf } from "@/components/scans/ScanShelf";
import { SCANS } from "@/lib/scans";

export const metadata: Metadata = {
  title: "Hold it in your room",
  description:
    "Put a craft piece scanned in 3D on your own table through a phone camera, " +
    "or turn it on any screen and see its estimated size."
};

export default function ScansPage() {
  return (
    <div className="grid min-w-0 gap-8 pb-section">
      <header className="grid gap-3 pt-6">
        <p className="kicker">{SCANS.length} pieces in 3D</p>
        <h1 className="m-0 font-headline text-h1 text-ink-1">Hold it in your room</h1>
        <p className="m-0 max-w-measure font-reading text-lede text-ink-2">
          Pick a piece and put it on your own table through your phone’s camera. On any screen, turn it in 3D.
        </p>
        <p className="m-0 max-w-measure font-ui text-ui text-ink-3">
          All are drawn to one scale, beside a bank card. A scan keeps a piece’s proportions, not its size, so
          each says where its figure comes from.
        </p>
      </header>
      <ScanShelf />
    </div>
  );
}
