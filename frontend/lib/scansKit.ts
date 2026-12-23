import type { UsdMesh } from "@/lib/scansUsdz";

export const KIT_SCRIPTS = [
  "/monographs/kit/vendor/three-0.187.0.min.js",
  "/monographs/kit/vendor/three-addons-0.187.0.min.js",
  "/monographs/kit/scan.js",
  "/monographs/kit/scan-ar.js"
];

export type ShelfKit = {
  say: (text: string) => void;
  reduced: () => boolean;
  seen: (changed: (shown: boolean) => void) => void;
  onMotion: (changed: () => void) => void;
};

export type ArPiece = { url: string; finish: string; sizeM: number; rests: "stands" | "lies" | "hangs" };

export type ArSession = { end: () => void };

export type ArPlacing = ArPiece & {
  overlay: HTMLElement;
  onReady: () => void;
  onPlaced: () => void;
  onFailed: () => void;
  onEnd: () => void;
};

declare global {
  interface Window {
    KVScan?: { shelf: (figure: HTMLElement, kit: ShelfKit) => { dispose: () => void } | undefined };
    KVScanAR?: {
      place: (piece: ArPlacing) => Promise<ArSession>;
      meshes: (piece: ArPiece) => Promise<UsdMesh[]>;
    };
  }
}

const loading = new Map<string, Promise<void>>();

function loadScript(src: string): Promise<void> {
  const held = loading.get(src);
  if (held) return held;
  const added = new Promise<void>((done, failed) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => done();
    script.onerror = () => {
      loading.delete(src);
      script.remove();
      failed(new Error(`the script ${src} did not load`));
    };
    document.head.appendChild(script);
  });
  loading.set(src, added);
  return added;
}

export async function loadScanKit(): Promise<void> {
  for (const src of KIT_SCRIPTS) await loadScript(src);
}
