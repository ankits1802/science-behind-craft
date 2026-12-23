"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import type { Sound } from "@/lib/soundsView";

export type SoundPlayer = {
  selected: string;
  playing: string | null;
  failed: string | null;
  play: (sound: Sound) => void;
  stop: () => void;
  toggle: (sound: Sound) => void;
  progressNow: () => number;
};

const PlayerContext = createContext<SoundPlayer | null>(null);

export function useSoundPlayer(): SoundPlayer {
  const player = useContext(PlayerContext);
  if (!player) throw new Error("A sound needs a SoundPlayerProvider above it.");
  return player;
}

function useOneAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const release = useCallback(() => {
    const held = audioRef.current;
    audioRef.current = null;
    if (!held) return;
    held.onended = null;
    held.onerror = null;
    held.pause();
  }, []);
  useEffect(() => release, [release]);
  const progressNow = useCallback(() => {
    const audio = audioRef.current;
    return audio && audio.duration > 0 ? Math.min(1, audio.currentTime / audio.duration) : 0;
  }, []);
  return { audioRef, release, progressNow };
}

export function SoundPlayerProvider({ first, children }: { first: string; children: ReactNode }) {
  const { audioRef, release, progressNow } = useOneAudio();
  const [selected, setSelected] = useState(first);
  const [playing, setPlaying] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);

  const stop = useCallback(() => {
    release();
    setPlaying(null);
  }, [release]);

  const play = useCallback(
    (sound: Sound) => {
      release();
      setFailed(null);
      setSelected(sound.id);
      const next = new Audio();
      audioRef.current = next;
      next.src = (sound.files.find((one) => next.canPlayType(one.type) !== "") ?? sound.files[0]).src;
      const fail = () => {
        if (audioRef.current !== next) return;
        stop();
        setFailed(sound.id);
      };
      next.onended = stop;
      next.onerror = fail;
      setPlaying(sound.id);
      next.play().catch(fail);
    },
    [audioRef, release, stop]
  );

  const toggle = useCallback((sound: Sound) => (playing === sound.id ? stop() : play(sound)), [playing, play, stop]);
  const player = useMemo(() => ({ selected, playing, failed, play, stop, toggle, progressNow }), [selected, playing, failed, play, stop, toggle, progressNow]);
  return <PlayerContext.Provider value={player}>{children}</PlayerContext.Provider>;
}
