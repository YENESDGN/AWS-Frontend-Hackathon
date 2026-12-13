import { HIGHLIGHT } from "@/modules/catalog";

const BARS = 40;
const SECONDS = 20;

type HighlightWaveProps = Readonly<{
  /** The chorus stays hidden until the visitor presses play. */
  isRevealed: boolean;
  time: number;
}>;

/** A drawn waveform: the most played part rises and lights up, played bars turn solid. */
export function HighlightWave({ isRevealed, time }: HighlightWaveProps) {
  return (
    <div aria-hidden="true" className="flex h-20 w-full items-center gap-0.5">
      {Array.from({ length: BARS }, (_, index) => {
        const second = (index / BARS) * SECONDS;
        const isHot = isRevealed && second >= HIGHLIGHT.start && second < HIGHLIGHT.end;
        const height = 18 + Math.abs(Math.sin(index * 1.7) * 30) + (isHot ? 45 : 0);
        return (
          <span
            key={index}
            className={`flex-1 transition-all intent-guidance ${isHot ? (second < time ? "bg-acid" : "bg-ember") : "bg-ink/30"}`}
            style={{ height: `${height}%` }}
          />
        );
      })}
    </div>
  );
}
