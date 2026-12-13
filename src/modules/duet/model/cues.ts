import type { Cue } from "./parts";
import type { Position } from "./timeline";

export type Turn = "play" | "next" | "wait";

export type CueState = Readonly<{
  /** "next" means this part comes in on the following bar. */
  turn: Turn;
  current: Cue | null;
  upcoming: Cue | null;
}>;

/** Cues must be in bar order. The count-in counts as the bar before the first one. */
export const cueStateAt = (cues: readonly Cue[], position: Position): CueState => {
  if (position.kind === "done") return { turn: "wait", current: null, upcoming: null };

  const bar = position.kind === "music" ? position.bar : -1;
  const current = cues.find((cue) => bar >= cue.bar && bar < cue.bar + cue.bars) ?? null;
  const upcoming = cues.find((cue) => cue.bar > bar) ?? null;
  const turn = current ? "play" : upcoming?.bar === bar + 1 ? "next" : "wait";
  return { turn, current, upcoming };
};
