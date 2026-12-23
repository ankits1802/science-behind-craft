"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

import { arPiece, useHandoff } from "@/components/scans/useHandoff";
import { Button } from "@/components/ui/button";
import type { Scan } from "@/lib/scans";
import type { ArSession } from "@/lib/scansKit";
import { sizeSentence } from "@/lib/scansSizes";

const NOTE = "m-0 font-ui text-ui text-ink-2";
const REFUSED = "The camera did not open. Allow the camera for this site and try again.";

function openQuickLook(address: string, piece: string): void {
  const anchor = document.createElement("a");
  anchor.rel = "ar";
  anchor.href = `${address}#allowsContentScaling=0`;
  anchor.download = `KalaVigyan_${piece}.usdz`;
  anchor.appendChild(document.createElement("img"));
  anchor.click();
}

function useCameraSession(scan: Scan) {
  const overlay = useRef<HTMLDivElement>(null);
  const session = useRef<ArSession | null>(null);
  const [open, setOpen] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [refused, setRefused] = useState(false);
  useEffect(() => () => session.current?.end(), []);
  const start = () => {
    const root = overlay.current;
    if (!root || !window.KVScanAR) return;
    root.hidden = false;
    setRefused(false);
    setPlaced(false);
    setOpen(true);
    const onEnd = () => setOpen(false);
    window.KVScanAR.place({ ...arPiece(scan), overlay: root, onPlaced: () => setPlaced(true), onEnd }).then(
      (opened) => {
        session.current = opened;
      },
      () => {
        setOpen(false);
        setRefused(true);
      }
    );
  };
  const close = () => session.current?.end();
  return [overlay, { open, placed, refused, start, close }] as const;
}

type CameraState = ReturnType<typeof useCameraSession>[1];

function Overlay({
  scan,
  camera,
  root
}: {
  scan: Scan;
  camera: CameraState;
  root: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={root}
      hidden={!camera.open}
      className="fixed inset-0 z-dialog flex flex-col items-center justify-between p-4"
    >
      <p className="m-0 rounded-card bg-raised px-4 py-2 text-center font-ui text-ui text-ink-1">
        {sizeSentence(scan.size)}
        <br />
        {camera.placed ? "Tap again to move it." : "Point at your table, then tap the ring."}
      </p>
      <Button variant="primary" onClick={camera.close}>
        Close the camera
      </Button>
    </div>
  );
}

export function ScanHandoff({ scan }: { scan: Scan }) {
  const { camera, ready, usdz, failed } = useHandoff(scan);
  const [overlay, session] = useCameraSession(scan);
  if (camera === "none" || failed) {
    return (
      <p className={NOTE} data-testid="handoff-viewer">
        The drawing to scale shows its size beside an everyday object.
      </p>
    );
  }
  return (
    <div className="grid gap-2" data-testid="handoff-camera">
      <Button
        variant="primary"
        busy={!ready}
        busyLabel="Getting it ready"
        onClick={() => (camera === "quicklook" && usdz ? openQuickLook(usdz, scan.piece) : session.start())}
      >
        Put it on your table
      </Button>
      <p className={NOTE}>Opens your camera. The picture stays on your phone.</p>
      {session.refused ? (
        <p role="alert" className="m-0 font-ui text-ui text-error">
          {REFUSED}
        </p>
      ) : null}
      <Overlay scan={scan} camera={session} root={overlay} />
    </div>
  );
}
