"use client";

import { createElement, use, useCallback, useEffect, useRef, useState, type ComponentType } from "react";

import { BLOCK_FAILED } from "@/components/answer/lazyBlock";
import { whenNear } from "@/components/answer/nearBlock";
import { MapRetry } from "@/components/map/MapRetry";

const DOOR_MARGIN = "50% 0px";
const AS_SERVED = { __html: "" };
const WORKED = "a[href], button, summary";

export type DoorUse = "worked" | "looked at";

function workedParts(holder: HTMLElement | null): HTMLElement[] {
  return holder ? [...holder.querySelectorAll<HTMLElement>(WORKED)] : [];
}

export function keptDoor<P extends object>(load: () => Promise<ComponentType<P>>, purpose: DoorUse): ComponentType<P> {
  const served = typeof window === "undefined" ? load() : null;
  function KeptDoor(props: P) {
    const holder = useRef<HTMLDivElement | null>(null);
    const kept = useRef<HTMLDivElement | null>(null);
    const focused = useRef(-1);
    const [live, setLive] = useState<{ View: ComponentType<P> } | null>(null);
    const [failed, setFailed] = useState(false);
    const open = useCallback(() => {
      setFailed(false);
      load().then(
        (View) => {
          focused.current = workedParts(holder.current).findIndex((part) => part === document.activeElement);
          setLive({ View });
        },
        () => setFailed(true)
      );
    }, []);
    useEffect(() => {
      if (purpose === "looked at" && kept.current?.hasChildNodes()) return;
      return whenNear(holder.current, open, undefined, DOOR_MARGIN);
    }, [open]);
    useEffect(() => {
      if (live && focused.current >= 0) workedParts(holder.current)[focused.current]?.focus({ preventScroll: true });
    }, [live]);
    const View = served ? use(served) : null;
    return (
      <div ref={holder} className="min-h-64 min-w-0" data-live={live ? "" : undefined}>
        {live ? (
          createElement(live.View, props)
        ) : View ? (
          <div suppressHydrationWarning>{createElement(View, props)}</div>
        ) : (
          <div ref={kept} suppressHydrationWarning dangerouslySetInnerHTML={AS_SERVED} />
        )}
        {failed ? <MapRetry message={BLOCK_FAILED} onRetry={open} className="mt-3" /> : null}
      </div>
    );
  }
  return KeptDoor;
}
