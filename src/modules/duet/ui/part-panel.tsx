import { INSTRUMENTS, labelOf, type InstrumentId } from "@/shared/music/vocabulary";
import type { CueState, Turn } from "../model/cues";

// The turn is always written out, so it never depends on colour alone.
const TURNS: Readonly<Record<Turn, Readonly<{ label: string; sheet: string; tag: string }>>> = {
  play: { label: "Şimdi sen", sheet: "bg-acid text-ground", tag: "bg-ground text-acid" },
  next: { label: "Hazırlan, sıradaki ölçüde sen", sheet: "bg-paper text-ground", tag: "bg-ember text-ground" },
  wait: { label: "Bekle", sheet: "bg-panel text-ink", tag: "bg-ground text-ink" },
};

type PartPanelProps = Readonly<{
  person: number;
  instrument: InstrumentId;
  state: CueState;
}>;

/** The lyric sheet one of the two players reads. */
export function PartPanel({ person, instrument, state }: PartPanelProps) {
  const { turn, current, upcoming } = state;
  const { label, sheet, tag } = TURNS[turn];
  const line = current ?? upcoming;

  return (
    <section
      aria-label={`${person}. kişinin partisyonu`}
      className={`flex flex-col gap-2 rounded-[3px] p-4 transition-colors intent-guidance md:p-6 ${sheet}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-sm font-bold">
          {person}. kişi / {labelOf(INSTRUMENTS)(instrument)}
        </p>
        <p className={`-rotate-2 px-2 py-0.5 font-display text-sm font-bold ${tag}`}>{label}</p>
      </div>
      <p className={`min-h-20 font-hand text-4xl leading-tight font-bold md:min-h-24 md:text-5xl ${current ? "" : "opacity-70"}`}>
        {line?.text ?? "Partisyon bitti."}
      </p>
      <p className="min-h-6">{current && upcoming && `Sonra: ${upcoming.text}`}</p>
    </section>
  );
}
