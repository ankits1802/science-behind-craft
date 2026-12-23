"use client";

import { useEffect, useRef } from "react";

import { motionAllowedNow, useMotionAllowed } from "@/components/motion/useMotionAllowed";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { Button } from "@/components/ui/button";
import { colourNote, modelUrl, posterUrl } from "@/lib/scans";
import type { ScanPiece } from "@/lib/scansPieces";
import { loadScanKit, type ShelfKit } from "@/lib/scansKit";

const STAGE =
  "relative aspect-[4/3] w-full touch-pan-y overflow-hidden rounded-plate bg-sunk [&_canvas]:invisible [&_canvas]:absolute [&_canvas]:inset-0 [&_canvas]:size-full data-[live]:[&_canvas]:visible data-[live]:[&_img]:invisible";

function useShelf(piece: ScanPiece) {
  const figure = useRef<HTMLElement>(null);
  const status = useRef<HTMLParagraphElement>(null);
  const motionChanged = useRef<() => void>(() => undefined);
  const allowed = useMotionAllowed();
  useEffect(() => motionChanged.current(), [allowed]);
  useEffect(() => {
    let gone = false;
    let shelf: { dispose: () => void } | undefined;
    let watcher: IntersectionObserver | undefined;
    const kit: ShelfKit = {
      say: (text) => {
        if (status.current) status.current.textContent = text;
      },
      reduced: () => !motionAllowedNow(),
      seen: (changed) => {
        watcher = new IntersectionObserver((entries) =>
          changed(entries.some((entry) => entry.isIntersecting))
        );
        if (figure.current) watcher.observe(figure.current);
      },
      onMotion: (changed) => {
        motionChanged.current = changed;
      }
    };
    loadScanKit().then(
      () => {
        if (!gone && figure.current) shelf = window.KVScan?.shelf(figure.current, kit);
      },
      () => kit.say("The 3D view did not load; its picture stays.")
    );
    return () => {
      gone = true;
      watcher?.disconnect();
      shelf?.dispose();
    };
  }, [piece.piece]);
  return { figure, status };
}

export function ScanViewer({ piece }: { piece: ScanPiece }) {
  const { figure, status } = useShelf(piece);
  return (
    <figure ref={figure} className="m-0 grid min-w-0 gap-2" data-testid="scan-viewer">
      <div data-stage role="img" aria-label={piece.alt} className={STAGE}>
        <img src={posterUrl(piece)} alt="" className="absolute inset-0 size-full object-contain" />
      </div>
      <p ref={status} role="status" className="m-0 min-h-[3em] font-ui text-caption text-ink-3" />
      <div hidden>
        <button
          type="button"
          data-scan={modelUrl(piece)}
          data-finish={piece.finish}
          data-name={piece.name}
          data-alt={piece.alt}
          data-poster={posterUrl(piece)}
          aria-pressed="true"
        >
          {piece.name}
        </button>
      </div>
      <div data-scan-controls hidden>
        <ActionGroup>
          <Button data-reset="" variant="quiet" size="sm">
            Face front
          </Button>
          <Button data-play="" variant="quiet" size="sm" aria-pressed="false">
            Turn it
          </Button>
        </ActionGroup>
      </div>
      {colourNote(piece) ? <p className="m-0 font-ui text-ui text-ink-2">{colourNote(piece)}</p> : null}
      <figcaption data-credit className="font-ui text-caption text-ink-3">
        {piece.source && piece.licence ? <Credit piece={piece} /> : piece.credit}
      </figcaption>
    </figure>
  );
}

function Credit({ piece }: { piece: ScanPiece }) {
  return (
    <>
      <a href={piece.source} className="text-indigo underline underline-offset-4">
        {piece.credit}
      </a>{" "}
      (
      <a href={piece.licence} className="text-indigo underline underline-offset-4">
        licence
      </a>
      )
    </>
  );
}
