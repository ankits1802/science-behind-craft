"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

import { arPiece } from "@/components/scans/useHandoff";
import type { SizedScan } from "@/lib/scans";
import type { ArSession } from "@/lib/scansKit";

export type CameraState = { open: boolean; loading: boolean; placed: boolean; trouble: string | null };

const CLOSED: CameraState = { open: false, loading: true, placed: false, trouble: null };
const REFUSED = "The camera did not open. Allow the camera for this site and try again.";
const UNABLE = "This phone could not start the camera view.";
const MISSING = "The piece did not load. Try again.";

export function troubleOf(error: unknown): string {
  const name = (error as { name?: string } | null)?.name;
  return name === "NotAllowedError" || name === "SecurityError" ? REFUSED : UNABLE;
}

export function useCameraSession(scan: SizedScan, overlay: RefObject<HTMLDivElement | null>) {
  const session = useRef<ArSession | null>(null);
  const [state, setState] = useState<CameraState>(CLOSED);
  useEffect(() => () => session.current?.end(), []);
  const change = (next: Partial<CameraState>) => setState((held) => ({ ...held, ...next }));
  const start = () => {
    const root = overlay.current;
    if (!root || !window.KVScanAR) return;
    setState(CLOSED);
    const events = {
      onReady: () => change({ loading: false }),
      onPlaced: () => change({ placed: true }),
      onFailed: () => change({ trouble: MISSING }),
      onEnd: () => change({ open: false })
    };
    window.KVScanAR.place({ ...arPiece(scan), overlay: root, ...events }).then(
      (opened) => {
        session.current = opened;
        change({ open: true });
      },
      (error) => change({ trouble: troubleOf(error) })
    );
  };
  return { ...state, start, close: () => session.current?.end() };
}
