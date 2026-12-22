"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

import { FILM_FORMATS, filmFile, PHONE_FILM_MEDIA } from "@/components/landing/moments/filmFiles";
import { stepAt, type FilmTimes } from "@/components/landing/moments/filmSteps";
import { motionAllowedNow } from "@/components/motion/useMotionAllowed";
import { IN_VIEW_MARGIN, nextStop } from "@/lib/playInView";

const END_SECONDS = 0.1;

export type FilmPhase = "waiting" | "film" | "still";

export type VideoEvents = {
  onLoadedData: () => void;
  onSeeked: () => void;
  onPlay: () => void;
  onPlaying: () => void;
  onPause: () => void;
  onTimeUpdate: () => void;
  onEnded: () => void;
  onError: () => void;
};

export type FilmParts = { frame: RefObject<HTMLDivElement | null>; video: RefObject<HTMLVideoElement | null> };

export type MomentFilm = {
  at: number;
  phase: FilmPhase;
  src: string | null;
  uncovered: boolean;
  playing: boolean;
  events: VideoEvents;
  show: (step: number) => void;
  toggle: () => void;
};

function savesData(): boolean {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return connection?.saveData === true || window.matchMedia("(prefers-reduced-data: reduce)").matches;
}

function playableFilm(folder: string): string | null {
  const probe = document.createElement("video");
  const format = FILM_FORMATS.find(({ type }) => probe.canPlayType(type) !== "");
  if (!format) return null;
  return filmFile(folder, window.matchMedia(PHONE_FILM_MEDIA).matches ? "phone" : "desktop", format.extension);
}

function arrived(image: HTMLImageElement | null | undefined): Promise<void> {
  if (!image || image.complete) return Promise.resolve();
  return new Promise((resolve) => {
    image.addEventListener("load", () => resolve(), { once: true });
    image.addEventListener("error", () => resolve(), { once: true });
  });
}

function pageLoaded(): Promise<void> {
  if (document.readyState === "complete") return Promise.resolve();
  return new Promise((resolve) => window.addEventListener("load", () => resolve(), { once: true }));
}

function seek(film: HTMLVideoElement, time: number): void {
  film.preload = "auto";
  film.currentTime = time;
}

export function useMomentFilm(folder: string, steps: readonly FilmTimes[], { frame, video }: FilmParts): MomentFilm {
  const rest = steps.length - 1;
  const wanted = useRef(true);
  const resting = useRef(false);
  const [at, setAt] = useState(rest);
  const [phase, setPhase] = useState<FilmPhase>("waiting");
  const [src, setSrc] = useState<string | null>(null);
  const [uncovered, setUncovered] = useState(false);
  const [playing, setPlaying] = useState(false);

  const restOnStill = useCallback((step: number) => {
    wanted.current = false;
    resting.current = true;
    video.current?.pause();
    setUncovered(false);
    setPlaying(false);
    setAt(step);
  }, [video]);

  const start = useCallback(() => {
    resting.current = false;
    video.current?.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === "AbortError") return;
      wanted.current = false;
      setPlaying(false);
    });
  }, [video]);

  useEffect(() => {
    let live = true;
    void Promise.all([arrived(frame.current?.querySelector("img")), pageLoaded()]).then(() => {
      if (!live) return;
      const film = motionAllowedNow() && !savesData() ? playableFilm(folder) : null;
      setSrc(film);
      setPhase((current) => (current === "waiting" && film ? "film" : "still"));
    });
    return () => {
      live = false;
    };
  }, [folder, frame]);

  useEffect(() => {
    const node = frame.current;
    if (phase !== "film" || !node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && wanted.current && motionAllowedNow()) start();
        else video.current?.pause();
      },
      { rootMargin: IN_VIEW_MARGIN }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [phase, frame, video, start]);

  useEffect(() => {
    const finished = () => restOnStill(rest);
    window.addEventListener("beforeprint", finished);
    return () => window.removeEventListener("beforeprint", finished);
  }, [rest, restOnStill]);

  const follow = () => {
    if (!motionAllowedNow()) {
      restOnStill(rest);
      setPhase("still");
      return;
    }
    if (video.current && !resting.current) setAt(stepAt(steps, video.current.currentTime));
  };

  const events: VideoEvents = {
    onLoadedData: () => setUncovered(true),
    onSeeked: () => setUncovered(true),
    onPlay: () => setPlaying(true),
    onPlaying: () => setUncovered(true),
    onPause: () => setPlaying(false),
    onTimeUpdate: follow,
    onEnded: () => {
      wanted.current = false;
      setPlaying(false);
      setAt(rest);
    },
    onError: () => {
      restOnStill(rest);
      setPhase("still");
    }
  };

  const show = (step: number) => {
    const film = video.current;
    resting.current = false;
    setAt(step);
    if (phase !== "film" || !film) {
      setPhase("still");
      return;
    }
    seek(film, playing ? steps[step].from : steps[step].still);
  };

  const toggle = () => {
    const film = video.current;
    if (phase !== "film" || !film || !motionAllowedNow()) {
      restOnStill(nextStop(at, steps.length));
      setPhase("still");
      return;
    }
    if (playing) {
      wanted.current = false;
      film.pause();
      return;
    }
    wanted.current = true;
    if (film.ended || film.currentTime >= film.duration - END_SECONDS) seek(film, 0);
    start();
  };

  return { at, phase, src, uncovered, playing, events, show, toggle };
}
