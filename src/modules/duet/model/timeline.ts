import type { Duet } from "./duets";

export const BEATS_PER_BAR = 4;
/** One bar of clicks before the music, recorded into the backtrack itself. */
export const COUNT_IN_BEATS = 4;

export const beatSeconds = ({ bpm }: Duet): number => 60 / bpm;

export const durationOf = (duet: Duet): number =>
  (COUNT_IN_BEATS + duet.bars * BEATS_PER_BAR) * beatSeconds(duet);

export type Position =
  | Readonly<{ kind: "count-in"; beatsLeft: number }>
  | Readonly<{ kind: "music"; bar: number; beat: number; chord: string; nextChord: string | null }>
  | Readonly<{ kind: "done" }>;

const chordOf = ({ chords }: Duet, bar: number): string => chords[bar % chords.length];

/** Where the duet is after `time` seconds of the backtrack. Bars and beats count from 0. */
export const positionAt = (duet: Duet, time: number): Position => {
  // The tiny offset keeps an exact beat boundary from rounding down.
  const beats = Math.floor(time / beatSeconds(duet) + 1e-6);
  if (beats < COUNT_IN_BEATS) return { kind: "count-in", beatsLeft: COUNT_IN_BEATS - beats };

  const played = beats - COUNT_IN_BEATS;
  const bar = Math.floor(played / BEATS_PER_BAR);
  if (bar >= duet.bars) return { kind: "done" };
  return {
    kind: "music",
    bar,
    beat: played % BEATS_PER_BAR,
    chord: chordOf(duet, bar),
    nextChord: bar + 1 < duet.bars ? chordOf(duet, bar + 1) : null,
  };
};
