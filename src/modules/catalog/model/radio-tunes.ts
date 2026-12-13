import type { GenreId } from "@/shared/music/vocabulary";

/** A short station jingle. Notes are MIDI numbers, null is a rest. */
export type Tune = Readonly<{
  wave: "sine" | "square" | "sawtooth" | "triangle";
  /** Seconds per note. */
  step: number;
  lead: readonly (number | null)[];
  /** One bass note for every four lead notes. */
  bass: readonly number[];
}>;

/** Dummy audio, synthesized in the browser, so there is nothing to license. */
export const TUNES: Readonly<Record<GenreId | "all", Tune>> = {
  all: { wave: "triangle", step: 0.16, lead: [67, 71, 74, 79, null, 74, 79, null], bass: [43, 43] },
  jazz: { wave: "sine", step: 0.24, lead: [62, 65, 69, 72, 71, null, 67, 64], bass: [38, 43] },
  rock: { wave: "square", step: 0.18, lead: [64, 64, 67, 64, 69, 67, 64, null], bass: [40, 45] },
  electronic: { wave: "sawtooth", step: 0.12, lead: [69, 76, 72, 76, 69, 76, 72, 79, 67, 74, 71, 74], bass: [45, 45, 43] },
  classical: { wave: "triangle", step: 0.18, lead: [60, 67, 64, 67, 62, 69, 65, 69, 64, 72, 67, 72], bass: [48, 50, 52] },
  indie: { wave: "triangle", step: 0.2, lead: [72, null, 76, 74, 72, 67, null, 69], bass: [48, 45] },
  rap: { wave: "square", step: 0.22, lead: [57, null, null, 60, null, 57, 55, null], bass: [33, 31] },
  metal: { wave: "sawtooth", step: 0.1, lead: [52, 52, 64, 52, 52, 63, 52, 52, 62, 52, 58, 59], bass: [28, 28, 28] },
  experimental: { wave: "sine", step: 0.21, lead: [61, 78, null, 66, 83, null, 59, 74], bass: [37, 30] },
};

export const noteFrequency = (midi: number): number => 440 * 2 ** ((midi - 69) / 12);
