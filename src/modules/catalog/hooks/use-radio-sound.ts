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

export function useRadioSound() {
  const [radio] = useState(createRadio);
  const { value: isMuted, update } = useStoredValue(MUTED);

  // Also runs when Next.js hides the page, so the radio never plays on another route.
  useEffect(() => radio.dispose, [radio]);

  return {
    isMuted,
    toggleMuted: () => {
      if (!isMuted) radio.silence();
      update((muted) => !muted);
    },
    hiss: (level: number, position: number) => {
      if (!isMuted) radio.setStatic(level, position);
    },
    play: (genre: GenreId | undefined) => {
      if (!isMuted) radio.playStation(TUNES[genre ?? "all"]);
    },
  };
}
