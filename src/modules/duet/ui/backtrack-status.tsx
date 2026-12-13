import type { Playback } from "@/modules/player";
import type { Duet } from "../model/duets";
import { positionAt } from "../model/timeline";

type BacktrackStatusProps = Readonly<{
  duet: Duet;
  /** Null until this duet's backtrack is loaded. */
  playback: Playback | null;
}>;

/** What the two players look at: the count-in, then the current and next chord. */
export function BacktrackStatus({ duet, playback }: BacktrackStatusProps) {
  const position = playback && playback.status !== "error" ? positionAt(duet, playback.time) : null;

  return (
    <div className="relative flex min-h-32 flex-col items-center justify-center overflow-hidden rounded-[3px] bg-ember p-4 text-center text-ground">
      <div aria-hidden="true" className="halftone absolute inset-0 opacity-25 [mask-image:linear-gradient(115deg,black,transparent_35%_65%,black)]" />
      <div className="relative">
        {position === null && (
          <p className="font-semibold">{playback ? "Altyapı yüklenemedi." : "Başlat'a basınca dört vuruşluk sayım duyulur."}</p>
        )}
        {position?.kind === "count-in" && (
          <p className="font-hand text-7xl leading-none font-bold tabular-nums">{position.beatsLeft}</p>
        )}
        {position?.kind === "music" && (
          <>
            <p className="font-display text-6xl leading-tight font-bold">{position.chord}</p>
            <p className="font-mono text-sm font-bold tabular-nums">
              Ölçü {position.bar + 1}/{duet.bars} · Vuruş {position.beat + 1}
              {position.nextChord && ` · Sırada ${position.nextChord}`}
            </p>
          </>
        )}
        {position?.kind === "done" && <p className="font-hand text-4xl font-bold">Düet bitti.</p>}
      </div>
    </div>
  );
}
