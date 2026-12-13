"use client";

import { createContext, use } from "react";
import type { Playback, Track } from "../model/playback";

export type Player = Readonly<{
  playback: Playback;
  /** Plays the track, or pauses and resumes it when it is already loaded. */
  play: (track: Track) => void;
  interrupt: (ms: number) => void;
  seek: (time: number) => void;
  close: () => void;
  /** Closes only when the given track is loaded. */
  release: (trackId: string) => void;
}>;

export const PlayerContext = createContext<Player | null>(null);

export function usePlayer(): Player {
  const player = use(PlayerContext);
  if (!player) throw new Error("usePlayer needs a PlayerProvider above it.");
  return player;
}
