"use client";

import { useRef, type RefObject } from "react";

import { PhoneCode } from "@/components/scans/PhoneCode";
import { useCameraSession } from "@/components/scans/useCameraSession";
import { useHandoff } from "@/components/scans/useHandoff";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { Button, buttonLook } from "@/components/ui/button";
import { colourNote, posterUrl, usdzUrl, type SizedScan } from "@/lib/scans";
import { sizeSentence } from "@/lib/scansSizes";

const NOTE = "m-0 font-ui text-ui text-ink-2";
const PILL = "m-0 rounded-card bg-raised px-4 py-2 text-center font-ui text-ui text-ink-1";
const PRIVACY = "Opens your camera. The picture stays on your phone.";

type Session = ReturnType<typeof useCameraSession>;

function guidance(session: Session): string {
  if (session.loading) return "Getting the piece";
  return session.placed ? "Tap again to move it." : "Point at your table, then tap the ring.";
}

function keepTap(node: HTMLElement | null) {
  node?.addEventListener("beforexrselect", (event) => event.preventDefault());
}

function Overlay(props: { scan: SizedScan; session: Session; root: RefObject<HTMLDivElement | null> }) {
  const { scan, session, root } = props;
  return (
    <div
      ref={root}
      hidden={!session.open}
      className="fixed inset-0 z-dialog flex flex-col items-center justify-between p-4"
    >
      <p className={PILL} role="status">
        {sizeSentence(scan.size, scan.side)}
        <br />
        {guidance(session)}
        {colourNote(scan) ? <span className="block">{colourNote(scan)}</span> : null}
      </p>
      <ActionGroup ref={keepTap}>
        <Button variant="primary" onClick={session.close}>
          Close the camera
        </Button>
      </ActionGroup>
    </div>
  );
}

function QuickLook({ scan }: { scan: SizedScan }) {
  return (
    <a
      rel="ar"
      href={`${usdzUrl(scan)}#allowsContentScaling=0`}
      aria-label="Put it on your table"
      {...buttonLook({ variant: "primary", className: "after:content-['Put_it_on_your_table']" })}
    >
      <img src={posterUrl(scan)} alt="" width={32} height={24} className="h-6 w-8 object-contain" />
    </a>
  );
}

function CameraButton({ scan, ready }: { scan: SizedScan; ready: boolean }) {
  const overlay = useRef<HTMLDivElement>(null);
  const { start, close, open, loading, placed, trouble } = useCameraSession(scan, overlay);
  const session = { start, close, open, loading, placed, trouble };
  return (
    <>
      <ActionGroup fill>
        <Button variant="primary" busy={!ready} busyLabel="Getting it ready" onClick={start}>
          Put it on your table
        </Button>
      </ActionGroup>
      {trouble ? (
        <p role="alert" className="m-0 font-ui text-ui text-error">
          {trouble}
        </p>
      ) : null}
      <Overlay scan={scan} session={session} root={overlay} />
    </>
  );
}

export function ScanHandoff({ scan }: { scan: SizedScan }) {
  const { camera, ready, failed } = useHandoff();
  const viewing = camera === "none" || camera === "checking" || failed;
  return (
    <div
      className="grid min-h-24 content-start gap-2"
      data-testid={viewing ? "handoff-viewer" : "handoff-camera"}
    >
      {viewing ? (
        <p className={NOTE}>The drawing to scale shows its size beside an everyday object.</p>
      ) : (
        <>
          {camera === "quicklook" ? (
            <ActionGroup fill>
              <QuickLook scan={scan} />
            </ActionGroup>
          ) : (
            <CameraButton scan={scan} ready={ready} />
          )}
          <p className={NOTE}>{PRIVACY}</p>
        </>
      )}
      {camera === "none" ? <PhoneCode /> : null}
    </div>
  );
}
