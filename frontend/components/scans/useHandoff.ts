"use client";

import { useEffect, useState } from "react";

import { modelUrl, type Scan } from "@/lib/scans";
import { loadScanKit, type ArPiece } from "@/lib/scansKit";
import { writeUsdz } from "@/lib/scansUsdz";

export type Camera = "webxr" | "quicklook" | "none";

export type Handoff = { camera: Camera; ready: boolean; usdz: string | null };

type XrNavigator = Navigator & { xr?: { isSessionSupported: (mode: string) => Promise<boolean> } };

export async function cameraOf(browser: XrNavigator, anchor: HTMLAnchorElement): Promise<Camera> {
  const immersive = await browser.xr?.isSessionSupported("immersive-ar").catch(() => false);
  if (immersive) return "webxr";
  return anchor.relList?.supports?.("ar") ? "quicklook" : "none";
}

export function arPiece(scan: Scan): ArPiece {
  return { url: modelUrl(scan), finish: scan.finish, heightM: scan.size.heightCm / 100 };
}

async function usdzAddress(scan: Scan): Promise<string> {
  const meshes = await window.KVScanAR!.meshes(arPiece(scan));
  return URL.createObjectURL(new Blob([writeUsdz(meshes)], { type: "model/vnd.usdz+zip" }));
}

export function useHandoff(scan: Scan): Handoff & { failed: boolean } {
  const [state, setState] = useState<Handoff>({ camera: "none", ready: false, usdz: null });
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let gone = false;
    let address: string | null = null;
    async function prepare() {
      const camera = await cameraOf(navigator, document.createElement("a"));
      if (gone || camera === "none") return;
      setState({ camera, ready: false, usdz: null });
      await loadScanKit();
      if (camera === "quicklook") address = await usdzAddress(scan);
      if (gone && address) URL.revokeObjectURL(address);
      else if (!gone) setState({ camera, ready: true, usdz: address });
    }
    prepare().catch(() => {
      if (!gone) setFailed(true);
    });
    return () => {
      gone = true;
      if (address) URL.revokeObjectURL(address);
    };
  }, [scan]);
  return { ...state, failed };
}
