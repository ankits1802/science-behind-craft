"use client";

import { useEffect, useRef } from "react";

import { stillsOf } from "@/components/exhibit/useExhibitShow";
import { FILM_FORMATS } from "@/components/landing/moments/filmFiles";
import type { ExhibitShow } from "@/lib/exhibit";
import { exhibitFilm, shapeNow } from "@/lib/exhibitFilm";
import { OFFLINE_CACHE, OFFLINE_SCOPE, OFFLINE_SCOPES, OFFLINE_WORKER } from "@/lib/exhibitOffline";

const FORGOTTEN = "kv-exhibit-forgot";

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

async function unregister(scopes: readonly string[]): Promise<void> {
  const registrations = await navigator.serviceWorker.getRegistrations();
  const ours = registrations.filter((registration) => scopes.includes(new URL(registration.scope).pathname));
  for (const registration of ours) registration.active?.postMessage({ type: "stop" });
  await Promise.all(ours.map((registration) => registration.unregister()));
}

async function forget(): Promise<void> {
  navigator.serviceWorker.controller?.postMessage({ type: "stop" });
  await unregister(OFFLINE_SCOPES);
  await caches.delete(OFFLINE_CACHE);
  if (!navigator.serviceWorker.controller) {
    window.sessionStorage.removeItem(FORGOTTEN);
    return;
  }
  if (window.sessionStorage.getItem(FORGOTTEN)) return;
  window.sessionStorage.setItem(FORGOTTEN, "true");
  window.location.reload();
}

function activeWorker(registration: ServiceWorkerRegistration): Promise<ServiceWorker | null> {
  const worker = registration.installing ?? registration.waiting ?? registration.active;
  if (!worker || worker.state === "activated") return Promise.resolve(worker);
  return new Promise((resolve) => {
    worker.addEventListener("statechange", () => {
      if (worker.state === "activated" || worker.state === "redundant") resolve(worker.state === "activated" ? worker : null);
    });
  });
}

async function keep(slug: string, show: ExhibitShow, release: string, wanted: () => boolean): Promise<void> {
  await unregister(OFFLINE_SCOPES.filter((scope) => scope !== OFFLINE_SCOPE));
  if (!wanted()) return;
  const worker = await activeWorker(await navigator.serviceWorker.register(OFFLINE_WORKER, { scope: OFFLINE_SCOPE, updateViaCache: "none" }));
  const loaded = performance.getEntriesByType("resource").map((entry) => entry.name);
  const urls = [window.location.pathname, `/exhibit/${encodeURIComponent(slug)}/show`, ...loaded, ...stillsOf(show), ...filmsOf(show)];
  if (wanted()) worker?.postMessage({ type: "keep", release, urls });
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
      await keep(slug, show, release, () => live);
    };
    settle().catch(() => undefined);
    return () => {
      live = false;
    };
  }, [slug, show, round]);
}
