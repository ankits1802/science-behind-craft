"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import type { Sound } from "@/lib/soundsView";

export type Playing = { sound: Sound; place: string; progress: number };
export type SoundPlayer = {
  playing: Playing | null;
  failed: string | null;
  play: (sound: Sound, place: string) => void;
  stop: () => void;
};

const PlayerContext = createContext<SoundPlayer | null>(null);

export function useSoundPlayer(): SoundPlayer {
  const player = useContext(PlayerContext);
  if (!player) throw new Error("A sound needs a SoundPlayerProvider above it.");
  return player;
}

function useOneAudio() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const frame = useRef(0);
  const release = useCallback(() => {
    cancelAnimationFrame(frame.current);
    const held = audio.current;
    audio.current = null;
    if (!held) return;
    held.onended = null;
    held.onerror = null;
    held.pause();
  }, []);
  useEffect(() => release, [release]);
  return { audio, frame, release };
}

export function SoundPlayerProvider({ children }: { children: ReactNode }) {
  const { audio, frame, release } = useOneAudio();
  const [playing, setPlaying] = useState<Playing | null>(null);
  const [failed, setFailed] = useState<string | null>(null);

  const stop = useCallback(() => {
    release();
    setPlaying(null);
  }, [release]);

  const play = useCallback(
    (sound: Sound, place: string) => {
      release();
      setFailed(null);
      const next = new Audio();
      audio.current = next;
      const file = sound.files.find((one) => next.canPlayType(one.type) !== "") ?? sound.files[0];
      next.src = file.src;
      const fail = () => {
        if (audio.current !== next) return;
        stop();
        setFailed(sound.id);
      };
      const follow = () => {
        if (audio.current !== next) return;
        const progress = next.duration > 0 ? Math.min(1, next.currentTime / next.duration) : 0;
        setPlaying({ sound, place, progress });
        frame.current = requestAnimationFrame(follow);
      };
      next.onended = stop;
      next.onerror = fail;
      setPlaying({ sound, place, progress: 0 });
      next.play().then(follow, fail);
    },
    [audio, frame, release, stop]
  );

  const player = useMemo(() => ({ playing, failed, play, stop }), [playing, failed, play, stop]);
  return <PlayerContext.Provider value={player}>{children}</PlayerContext.Provider>;
}
