"use client";

import { useEffect, useRef, useState } from "react";

import { PHONE_FILM_MEDIA, stillFile } from "@/components/landing/moments/filmFiles";
import { MAKING_SCENES } from "@/components/making/scenes";
import { receivedShow, type ExhibitShow } from "@/lib/exhibit";

async function latestShow(slug: string): Promise<ExhibitShow | null> {
  try {
    const response = await fetch(`/exhibit/${encodeURIComponent(slug)}/show`, { cache: "no-store" });
    return response.ok ? receivedShow(await response.json()) : null;
  } catch {
    return null;
  }
}

function stillsOf(show: ExhibitShow): string[] {
  const shape = window.matchMedia(PHONE_FILM_MEDIA).matches ? "phone" : "desktop";
  return show.crafts.flatMap(({ film }) => film?.steps.map((_, step) => stillFile(film.folder, shape, step)) ?? []);
}

function useKeptStills(show: ExhibitShow): void {
  const kept = useRef(new Map<string, HTMLImageElement>());
  useEffect(() => {
    const wanted = stillsOf(show);
    for (const url of kept.current.keys()) if (!wanted.includes(url)) kept.current.delete(url);
    for (const url of wanted) {
      if (kept.current.has(url)) continue;
      const picture = new Image();
      picture.src = url;
      kept.current.set(url, picture);
    }
  }, [show]);
}

function useReadyPainters(show: ExhibitShow): void {
  useEffect(() => {
    for (const craft of show.crafts) if (craft.made) MAKING_SCENES[craft.slug]?.painter().catch(() => undefined);
  }, [show]);
}

export function useExhibitShow(slug: string, initial: ExhibitShow, round: number): ExhibitShow {
  const [show, setShow] = useState(initial);
  useKeptStills(show);
  useReadyPainters(show);
  useEffect(() => {
    if (round === 0) return;
    let live = true;
    void latestShow(slug).then((latest) => {
      if (live && latest) setShow((held) => (JSON.stringify(held) === JSON.stringify(latest) ? held : latest));
    });
    return () => {
      live = false;
    };
  }, [slug, round]);
  return show;
}
