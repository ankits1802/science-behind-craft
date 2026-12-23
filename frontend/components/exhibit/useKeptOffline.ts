"use client";

import { useEffect, useRef } from "react";

import { stillsOf } from "@/components/exhibit/useExhibitShow";
import { FILM_FORMATS } from "@/components/landing/moments/filmFiles";
import type { ExhibitShow } from "@/lib/exhibit";
import { exhibitFilm, shapeNow } from "@/lib/exhibitFilm";
import { OFFLINE_CACHE, OFFLINE_SCOPE, OFFLINE_WORKER } from "@/lib/exhibitOffline";

async function releaseNow(): Promise<string | null> {
  try {
    const response = await fetch("/api/version", { cache: "no-store" });
    if (!response.ok) return null;
    const { commit, builtAt } = (await response.json()) as { commit?: string | null; builtAt?: string };
    return commit ?? builtAt ?? null;
  } catch {
    return null;
  }
}

function filmsOf(show: ExhibitShow): string[] {
  const probe = document.createElement("video");
  const format = FILM_FORMATS.find(({ type }) => probe.canPlayType(type) !== "");
  return format ? show.crafts.flatMap(({ film }) => (film ? [exhibitFilm(film.folder, shapeNow(), format.extension)] : [])) : [];
}

async function forget(): Promise<void> {
  const held = await navigator.serviceWorker.getRegistrations();
  await Promise.all(held.filter((registration) => new URL(registration.scope).pathname === OFFLINE_SCOPE).map((registration) => registration.unregister()));
  await caches.delete(OFFLINE_CACHE);
}

async function keep(slug: string, show: ExhibitShow, release: string): Promise<void> {
  await navigator.serviceWorker.register(OFFLINE_WORKER, { scope: OFFLINE_SCOPE, updateViaCache: "none" });
  const registration = await navigator.serviceWorker.ready;
  const loaded = performance.getEntriesByType("resource").map((entry) => entry.name);
  const urls = [window.location.pathname, `/exhibit/${encodeURIComponent(slug)}/show`, ...loaded, ...stillsOf(show), ...filmsOf(show)];
  registration.active?.postMessage({ release, urls });
}

export function useKeptOffline(slug: string, show: ExhibitShow, round: number): void {
  const running = useRef<string | null>(null);
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    if (!show.offline) {
      forget().catch(() => undefined);
      return;
    }
    let live = true;
    const settle = async () => {
      const release = await releaseNow();
      if (!live || release === null) return;
      if (running.current !== null && running.current !== release) {
        window.location.reload();
        return;
      }
      running.current = release;
      await keep(slug, show, release);
    };
    settle().catch(() => undefined);
    return () => {
      live = false;
    };
  }, [slug, show, round]);
}
