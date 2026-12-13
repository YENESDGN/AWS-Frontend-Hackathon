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
    <div className="flex min-h-28 flex-col items-center justify-center rounded-xl bg-wine p-4 text-center">
      {position === null && (
        <p>{playback ? "Altyapı yüklenemedi." : "Başlat'a basınca dört vuruşluk sayım duyulur."}</p>
      )}
      {position?.kind === "count-in" && (
        <p className="font-display text-5xl font-semibold tabular-nums">{position.beatsLeft}</p>
      )}
      {position?.kind === "music" && (
        <>
          <p className="font-display text-5xl font-semibold">{position.chord}</p>
          <p className="text-sm tabular-nums">
            Ölçü {position.bar + 1}/{duet.bars} · Vuruş {position.beat + 1}
            {position.nextChord && ` · Sırada ${position.nextChord}`}
          </p>
        </>
      )}
      {position?.kind === "done" && <p className="font-display text-2xl">Düet bitti.</p>}
    </div>
  );
}
