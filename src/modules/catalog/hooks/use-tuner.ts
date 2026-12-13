"use client";

import { useRef, useState } from "react";
import type { GenreId } from "@/shared/music/vocabulary";
import { LAST_STATION, noiseAt, STATIONS } from "../model/stations";

type TunerOptions = Readonly<{
  genre: GenreId | undefined;
  onChange: (genre: GenreId | undefined) => void;
  /** Called while the dial is being dragged. `level` is the loudness of the static. */
  onStatic: (level: number, position: number) => void;
  /** Called when the needle comes to rest on a station. */
  onArrive: (genre: GenreId | undefined) => void;
}>;

/** Dragging and stepping through the stations. How the dial looks is up to the component. */
export function useTuner({ genre, onChange, onStatic, onArrive }: TunerOptions) {
  const selected = STATIONS.findIndex(({ id }) => id === genre);
  const [drag, setDrag] = useState<number | null>(null);
  const isHeld = useRef(false);
  const hasMoved = useRef(false);
  const position = drag ?? selected;

  const tune = (wanted: number) => {
    const next = Math.min(LAST_STATION, Math.max(0, wanted));
    // Arrow keys move a range input by a tiny step: treat any such nudge as "next station".
    const isNudge = !isHeld.current && Math.abs(next - selected) < 1;
    const target = isNudge ? selected + Math.sign(next - selected) : Math.round(next);
    setDrag(isHeld.current ? next : null);
    onChange(STATIONS[target].id);
    if (isHeld.current) {
      hasMoved.current = true;
      onStatic(0.25 + noiseAt(next) * 0.75, next);
    } else if (target !== selected) {
      onArrive(STATIONS[target].id);
    }
  };

  return {
    position,
    station: STATIONS[Math.round(position)],
    noise: noiseAt(position),
    isDragging: drag !== null,
    tune,
    grab: () => {
      isHeld.current = true;
    },
    release: () => {
      isHeld.current = false;
      setDrag(null);
      if (hasMoved.current) onArrive(genre);
      hasMoved.current = false;
    },
  };
}
