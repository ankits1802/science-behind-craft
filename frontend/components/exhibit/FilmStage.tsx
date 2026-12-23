"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

import { FILM_FORMATS } from "@/components/landing/moments/filmFiles";
import { stepAt } from "@/components/landing/moments/filmSteps";
import type { FilmMoment } from "@/components/landing/moments/resolveMoment";
import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import { exhibitFilm, exhibitStill, PORTRAIT_MEDIA, shapeNow } from "@/lib/exhibitFilm";

const WATCH_MS = 1_000;
const STALLED_TICKS = 4;

function playableFilm(folder: string): string | null {
  const probe = document.createElement("video");
  const format = FILM_FORMATS.find(({ type }) => probe.canPlayType(type) !== "");
  return format ? exhibitFilm(folder, shapeNow(), format.extension) : null;
}

function run(video: HTMLVideoElement): void {
  video.play().catch(() => undefined);
}

function seek(video: HTMLVideoElement, time: number): void {
  video.currentTime = time;
}

function useFilmSource(folder: string): string | null {
  const moves = useMotionAllowed();
  const [source, setSource] = useState<string | null>(null);
  useEffect(() => {
    const chosen = setTimeout(() => setSource(moves ? playableFilm(folder) : null), 0);
    return () => clearTimeout(chosen);
  }, [folder, moves]);
  return source;
}

function useStepPlayback(video: RefObject<HTMLVideoElement | null>, moment: FilmMoment, { source, step, paused }: { source: string | null; step: number | null; paused: boolean }): void {
  useEffect(() => {
    const node = video.current;
    if (node) seek(node, step === null ? 0 : moment.steps[step].from);
  }, [video, moment.steps, source, step]);
  useEffect(() => {
    const node = video.current;
    if (!node) return;
    if (paused) node.pause();
    else if (!node.ended) run(node);
  }, [video, source, step, paused]);
  useEffect(() => {
    const node = video.current;
    if (!node) return;
    return () => {
      if (node.isConnected) return;
      node.pause();
      node.removeAttribute("src");
      node.load();
    };
  }, [video, source]);
}

function useStalled(video: RefObject<HTMLVideoElement | null>, source: string | null, paused: boolean): boolean {
  const [stalled, setStalled] = useState(false);
  useEffect(() => {
    let last = -1;
    let ticks = 0;
    const watch = setInterval(() => {
      const node = video.current;
      if (!node || paused || node.ended || node.dataset.held === "true") return;
      ticks = node.currentTime === last ? ticks + 1 : 0;
      last = node.currentTime;
      setStalled(ticks >= STALLED_TICKS);
    }, WATCH_MS);
    return () => clearInterval(watch);
  }, [video, source, paused]);
  return stalled;
}

export function FilmStage({ moment, step, paused }: { moment: FilmMoment; step: number | null; paused: boolean }) {
  const video = useRef<HTMLVideoElement | null>(null);
  const source = useFilmSource(moment.folder);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [at, setAt] = useState(0);
  useStepPlayback(video, moment, { source, step, paused });
  const stalled = useStalled(video, source, paused);
  const still = step ?? moment.steps.length - 1;
  const current = step ?? (source && !failed ? at : still);
  const follow = () => {
    const node = video.current;
    if (!node) return;
    setAt(stepAt(moment.steps, node.currentTime));
    const end = step === null ? undefined : moment.steps[step + 1]?.from;
    const reached = end !== undefined && node.currentTime >= end;
    node.dataset.held = String(reached);
    if (reached) node.pause();
  };
  return (
    <figure className="kv-exhibit-figure">
      <div className="kv-exhibit-film">
        <picture>
          <source media={PORTRAIT_MEDIA} srcSet={exhibitStill(moment.folder, "portrait", still)} />
          <img className="kv-exhibit-still" src={exhibitStill(moment.folder, "landscape", still)} alt={moment.steps[still].shows} decoding="async" />
        </picture>
        {source && !failed ? <video ref={video} className="kv-exhibit-reel" data-uncovered={playing && !stalled ? "" : undefined} src={source} muted playsInline preload="auto" disablePictureInPicture tabIndex={-1} aria-hidden onPlaying={() => setPlaying(true)} onSeeked={() => setPlaying(true)} onTimeUpdate={follow} onError={() => setFailed(true)} /> : null}
      </div>
      <ol className="kv-exhibit-steps" aria-label={`Steps of ${moment.name}`}>
        {moment.steps.map((entry, index) => (
          <li key={entry.label} aria-current={index === current ? "step" : undefined}>
            {entry.label}
          </li>
        ))}
      </ol>
      <figcaption className="kv-exhibit-credit">{moment.film.credit}</figcaption>
    </figure>
  );
}
