"use client";

import { useEffect, useReducer, useState } from "react";

import { IDLE_MS, PLAYER_START, playerState, type PlayerAction, type PlayerState } from "@/lib/exhibitPlayer";

const WAKE_RETRY_MS = 30_000;
const KEY_ACTIONS: Readonly<Record<string, "next" | "back" | "pause" | "restart">> = { ArrowRight: "next", ArrowLeft: "back", " ": "pause", Home: "restart" };

function useWakeLock(): void {
  useEffect(() => {
    let lock: WakeLockSentinel | null = null;
    let asking = false;
    let live = true;
    const hold = async () => {
      if (!live || asking || (lock && !lock.released) || document.visibilityState !== "visible" || !("wakeLock" in navigator)) return;
      asking = true;
      try {
        const next = await navigator.wakeLock.request("screen");
        if (live) lock = next;
        else await next.release();
        next.addEventListener("release", () => void hold(), { once: true });
      } catch {
        lock = null;
      }
      asking = false;
    };
    void hold();
    const again = setInterval(() => void hold(), WAKE_RETRY_MS);
    document.addEventListener("visibilitychange", hold);
    return () => {
      live = false;
      clearInterval(again);
      document.removeEventListener("visibilitychange", hold);
      lock?.release().catch(() => undefined);
    };
  }, []);
}

export function useFullScreen(): { offered: boolean; open: () => void } {
  const [offered, setOffered] = useState(false);
  useEffect(() => {
    const look = () => setOffered(document.fullscreenEnabled && !document.fullscreenElement);
    look();
    document.addEventListener("fullscreenchange", look);
    return () => document.removeEventListener("fullscreenchange", look);
  }, []);
  return { offered, open: () => void document.documentElement.requestFullscreen().catch(() => undefined) };
}

export function useVisitorInput(count: number, dispatch: (action: PlayerAction) => void): void {
  useEffect(() => {
    const touched = () => dispatch({ type: "touch" });
    const pressed = (event: KeyboardEvent) => {
      touched();
      const type = KEY_ACTIONS[event.key];
      const onControl = event.target instanceof HTMLButtonElement;
      if (!type || (type === "pause" && onControl) || event.altKey || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      dispatch(type === "next" || type === "back" ? { type, count } : { type });
    };
    window.addEventListener("pointerdown", touched);
    window.addEventListener("keydown", pressed);
    return () => {
      window.removeEventListener("pointerdown", touched);
      window.removeEventListener("keydown", pressed);
    };
  }, [count, dispatch]);
}

export function useKiosk(): { state: PlayerState; dispatch: (action: PlayerAction) => void } {
  const [state, dispatch] = useReducer(playerState, PLAYER_START);
  useWakeLock();
  useEffect(() => {
    if (!state.awake) return;
    const idle = setTimeout(() => {
      if (document.activeElement instanceof HTMLButtonElement) document.activeElement.blur();
      dispatch({ type: "idle" });
    }, IDLE_MS);
    return () => clearTimeout(idle);
  }, [state.awake, state.touches]);
  return { state, dispatch };
}

export function useScenePace(state: PlayerState, holdMs: number, count: number, dispatch: (action: PlayerAction) => void): void {
  useEffect(() => {
    if (state.paused) return;
    const next = setTimeout(() => dispatch({ type: "next", count }), holdMs);
    return () => clearTimeout(next);
  }, [state.index, state.round, state.paused, holdMs, count, dispatch]);
}
