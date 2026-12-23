"use client";

import { createElement, use, useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ComponentType } from "react";

import { BLOCK_FAILED } from "@/components/answer/lazyBlock";
import { whenNear } from "@/components/answer/nearBlock";
import { MapRetry } from "@/components/map/MapRetry";

const DOOR_MARGIN = "50% 0px";
const AS_SERVED = { __html: "" };
const WORKED = "a[href], button, summary";
const NEVER_CHANGES = () => () => undefined;

export type DoorUse = "worked" | "looked at";

function workedParts(holder: HTMLElement | null): HTMLElement[] {
  return holder ? [...holder.querySelectorAll<HTMLElement>(WORKED)] : [];
}

function useServedMarkup(): boolean {
  const hydrating = useSyncExternalStore(NEVER_CHANGES, () => false, () => true);
  const [served] = useState(hydrating);
  return served;
}

export function keptDoor<P extends object>(load: () => Promise<ComponentType<P>>, purpose: DoorUse): ComponentType<P> {
  const onServer = typeof window === "undefined" ? load() : null;
  let code: Promise<ComponentType<P> | null> | null = null;
  const askForCode = () => {
    code = load().catch(() => null);
    return code;
  };
  const codeAskedOnce = () => code ?? askForCode();
  function KeptDoor(props: P) {
    const holder = useRef<HTMLDivElement | null>(null);
    const focused = useRef(-1);
    const served = useServedMarkup();
    const [live, setLive] = useState<{ View: ComponentType<P> } | null>(null);
    const [failed, setFailed] = useState(false);
    const Written = onServer ? use(onServer) : null;
    const Arrived = served || live ? null : use(codeAskedOnce());
    const View = live?.View ?? Arrived;
    const open = useCallback(() => {
      void askForCode().then((Loaded) => {
        setFailed(Loaded === null);
        if (Loaded === null) return;
        focused.current = workedParts(holder.current).findIndex((part) => part === document.activeElement);
        setLive({ View: Loaded });
      });
    }, []);
    useEffect(() => (served && purpose === "worked" ? whenNear(holder.current, open, undefined, DOOR_MARGIN) : undefined), [served, open]);
    useLayoutEffect(() => {
      if (!live || focused.current < 0) return;
      const parts = workedParts(holder.current);
      (parts[focused.current] ?? parts[0])?.focus({ preventScroll: true });
    }, [live]);
    return (
      <div ref={holder} className="min-h-64 min-w-0" data-live={View ? "" : undefined}>
        {Written ? <div suppressHydrationWarning>{createElement(Written, props)}</div> : null}
        {!Written && View ? createElement(View, props) : null}
        {!Written && !View && served ? <div suppressHydrationWarning dangerouslySetInnerHTML={AS_SERVED} /> : null}
        {failed || (!served && !View) ? <MapRetry message={BLOCK_FAILED} onRetry={open} className="mt-3" /> : null}
      </div>
    );
  }
  return KeptDoor;
}
