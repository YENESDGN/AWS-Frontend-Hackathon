"use client";

import { useEffect, useReducer, useState, type ReactNode } from "react";
import { createAudioController } from "../hooks/audio-controller";
import { PlayerContext, type Player } from "../hooks/use-player";
import { idle, reducePlayback } from "../model/playback";
import { MiniPlayer } from "./mini-player";

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [playback, dispatch] = useReducer(reducePlayback, idle);
  const [controller] = useState(() => createAudioController(dispatch));

  useEffect(() => controller.dispose, [controller]);

  const player: Player = {
    playback,
    play: (track) => {
      const isLoaded = playback.track?.id === track.id && playback.status !== "error";
      if (isLoaded) controller.toggle();
      else controller.load(track);
    },
    interrupt: controller.interrupt,
    seek: controller.seek,
    close: controller.close,
    release: controller.release,
  };

  return (
    <PlayerContext value={player}>
      <div className="flex min-h-dvh flex-col">
        <div className="flex-1">{children}</div>
        <MiniPlayer />
      </div>
    </PlayerContext>
  );
}
