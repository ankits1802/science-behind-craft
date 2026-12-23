"use client";

import { useEffect, useRef, type RefObject } from "react";

import { MomentPicture } from "@/components/landing/moments/MomentPlayer";
import type { FilmMoment } from "@/components/landing/moments/resolveMoment";
import { useMomentFilm, type FilmPhase, type MomentFilm } from "@/components/landing/moments/useMomentFilm";

function run(video: HTMLVideoElement): void {
  video.play().catch(() => undefined);
}

function seek(video: HTMLVideoElement, time: number): void {
  video.currentTime = time;
}

function useReleasedOnLeave(video: RefObject<HTMLVideoElement | null>, phase: FilmPhase): void {
  useEffect(() => {
    const node = video.current;
    return () => {
      if (!node || node.isConnected) return;
      node.pause();
      node.removeAttribute("src");
      node.load();
    };
  }, [video, phase]);
}

function useStep(film: MomentFilm, video: RefObject<HTMLVideoElement | null>, { steps }: FilmMoment, step: number | null, paused: boolean): void {
  const latest = useRef(film);
  useEffect(() => {
    latest.current = film;
  });
  useEffect(() => {
    if (step === null || film.phase === "waiting") return;
    const node = video.current;
    if (film.phase === "still" || !node) {
      latest.current.show(step);
      return;
    }
    seek(node, steps[step].from);
    run(node);
  }, [step, film.phase, video, steps]);
  useEffect(() => {
    const node = video.current;
    if (step !== null && node && film.playing && film.at > step) seek(node, steps[step].from);
  }, [step, film.at, film.playing, video, steps]);
  useEffect(() => {
    const node = video.current;
    if (!node || film.phase !== "film") return;
    if (paused) node.pause();
    else if (!node.ended) run(node);
  }, [paused, film.phase, video]);
}

export function FilmStage({ moment, step, paused }: { moment: FilmMoment; step: number | null; paused: boolean }) {
  const frame = useRef<HTMLDivElement | null>(null);
  const video = useRef<HTMLVideoElement | null>(null);
  const film = useMomentFilm(moment.folder, moment.steps, { frame, video });
  useStep(film, video, moment, step, paused);
  useReleasedOnLeave(video, film.phase);
  return (
    <figure className="kv-exhibit-figure">
      <div className="kv-exhibit-film">
        <MomentPicture folder={moment.folder} steps={moment.steps} film={film} frame={frame} video={video} />
      </div>
      <ol className="kv-exhibit-steps" aria-label={`Steps of ${moment.name}`}>
        {moment.steps.map((entry, index) => (
          <li key={entry.label} aria-current={index === film.at ? "step" : undefined}>
            {entry.label}
          </li>
        ))}
      </ol>
      <figcaption className="kv-exhibit-credit">{moment.film.credit}</figcaption>
    </figure>
  );
}
