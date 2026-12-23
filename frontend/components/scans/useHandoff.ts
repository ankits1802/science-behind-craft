"use client";

import { useEffect, useState } from "react";

import { modelUrl, type SizedScan } from "@/lib/scans";
import { loadScanKit, type ArPiece } from "@/lib/scansKit";

export type Camera = "checking" | "webxr" | "quicklook" | "none";

export type Handoff = { camera: Camera; ready: boolean; failed: boolean };

type XrNavigator = Navigator & { xr?: { isSessionSupported: (mode: string) => Promise<boolean> } };

export async function cameraOf(browser: XrNavigator, anchor: HTMLAnchorElement): Promise<Camera> {
  const immersive = await browser.xr?.isSessionSupported("immersive-ar").catch(() => false);
  if (immersive) return "webxr";
  return anchor.relList?.supports?.("ar") ? "quicklook" : "none";
}

export function arPiece(scan: SizedScan): ArPiece {
  return { url: modelUrl(scan), finish: scan.finish, sizeM: scan.size.cm / 100, rests: scan.rests };
}

export function useHandoff(): Handoff {
  const [state, setState] = useState<Handoff>({ camera: "checking", ready: false, failed: false });
  useEffect(() => {
    let gone = false;
    const show = (next: Handoff) => {
      if (!gone) setState(next);
    };
    async function prepare() {
      const camera = await cameraOf(navigator, document.createElement("a"));
      show({ camera, ready: camera !== "webxr", failed: false });
      if (camera !== "webxr") return;
      await loadScanKit();
      show({ camera, ready: true, failed: false });
    }
    prepare().catch(() => show({ camera: "none", ready: false, failed: true }));
    return () => {
      gone = true;
    };
  }, []);
  return state;
}
