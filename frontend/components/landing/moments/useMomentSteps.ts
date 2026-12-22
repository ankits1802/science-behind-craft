"use client";

import { useCallback, useEffect, useState, type RefObject } from "react";

import { usePlayInView } from "@/components/motion/usePlayInView";
import { parseDuration } from "@/lib/motion";

export type MomentSteps = { at: number; armed: boolean; ready: boolean; playing: boolean; show: (step: number) => void; toggle: () => void };

const beat = () => parseDuration(getComputedStyle(document.documentElement).getPropertyValue("--dur-vat"));

function arrived(image: HTMLImageElement): Promise<void> {
  if (image.complete && image.naturalWidth > 0) return Promise.resolve();
  return new Promise((resolve) => image.addEventListener("load", () => resolve(), { once: true }));
}

export function useMomentSteps(count: number, watched: RefObject<HTMLElement | null>): MomentSteps {
  const play = usePlayInView(count, count - 1, watched, beat, { once: true, held: true });
  const [armed, setArmed] = useState(false);
  const [ready, setReady] = useState(false);
  const { release, settle } = play;

  useEffect(() => {
    const finished = () => settle(count - 1);
    window.addEventListener("beforeprint", finished);
    return () => window.removeEventListener("beforeprint", finished);
  }, [count, settle]);

  useEffect(() => {
    let live = true;
    const pictures = () => [...(watched.current?.querySelectorAll("img") ?? [])];
    if (!armed) {
      void Promise.all(pictures().map(arrived)).then(() => live && setArmed(true));
    } else {
      void Promise.all(pictures().map(arrived)).then(() => {
        if (!live) return;
        setReady(true);
        release();
      });
    }
    return () => {
      live = false;
    };
  }, [armed, watched, release]);

  return { at: play.at, armed, ready, playing: play.playing, show: play.choose, toggle: play.toggle };
}
