"use client";

import { useEffect, useState } from "react";
import type { GenreId } from "@/shared/music/vocabulary";
import type { StoredValue } from "@/shared/lib/stored-value";
import { useStoredValue } from "@/shared/lib/use-stored-value";
import { TUNES } from "../model/radio-tunes";
import { createRadio } from "./radio-engine";

const MUTED: StoredValue<boolean> = {
  key: "resonance:radio-muted",
  initial: false,
  isValid: (value): value is boolean => typeof value === "boolean",
};

export type RadioLink = Readonly<{
  /** A song has priority: the radio goes quiet when one starts. */
  isSongPlaying: boolean;
  /** Called with how long the radio will sound, so a song can make room. */
  onSound: (ms: number) => void;
}>;

export function useRadioSound({ isSongPlaying, onSound }: RadioLink) {
  const [radio] = useState(createRadio);
  const { value: isMuted, update } = useStoredValue(MUTED);

  // Also runs when Next.js hides the page, so the radio never plays on another route.
  useEffect(() => radio.dispose, [radio]);

  useEffect(() => {
    if (isSongPlaying) radio.silence();
  }, [isSongPlaying, radio]);

  return {
    isMuted,
    toggleMuted: () => {
      if (!isMuted) radio.silence();
      update((muted) => !muted);
    },
    hiss: (level: number, position: number) => {
      if (isMuted) return;
      onSound(2500);
      radio.setStatic(level, position);
    },
    play: (genre: GenreId | undefined) => {
      if (!isMuted) onSound(radio.playStation(TUNES[genre ?? "all"]) * 1000);
    },
  };
}
