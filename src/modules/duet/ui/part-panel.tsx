import { INSTRUMENTS, labelOf, type InstrumentId } from "@/shared/music/vocabulary";
import type { CueState, Turn } from "../model/cues";

// The turn is always written out, so it never depends on colour alone.
const TURNS: Readonly<Record<Turn, Readonly<{ label: string; className: string }>>> = {
  play: { label: "Şimdi sen", className: "border-accent bg-wine" },
  next: { label: "Hazırlan, sıradaki ölçüde sen", className: "border-accent bg-panel" },
  wait: { label: "Bekle", className: "border-ink/15 bg-panel" },
};

type PartPanelProps = Readonly<{
  person: number;
  instrument: InstrumentId;
  state: CueState;
}>;

/** What one of the two players reads. */
export function PartPanel({ person, instrument, state }: PartPanelProps) {
  const { turn, current, upcoming } = state;
  const { label, className } = TURNS[turn];
  const line = current ?? upcoming;

  return (
    <section
      aria-label={`${person}. kişinin partisyonu`}
      className={`flex flex-col gap-1 rounded-xl border-2 p-4 transition-colors intent-guidance ${className}`}
    >
      <p className="text-sm">
        {person}. kişi · {labelOf(INSTRUMENTS)(instrument)}
      </p>
      <p className="text-sm font-semibold">{label}</p>
      <p className={`min-h-16 font-display text-2xl font-semibold ${current ? "" : "text-muted"}`}>
        {line?.text ?? "Partisyon bitti."}
      </p>
      <p className="min-h-5 text-sm">{current && upcoming && `Sonra: ${upcoming.text}`}</p>
    </section>
  );
}
