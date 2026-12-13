import { INSTRUMENTS, labelOf, type InstrumentId } from "@/shared/music/vocabulary";
import { Vinyl } from "@/shared/ui/vinyl";
import type { Listing } from "../model/listings";

const nameOf = labelOf(INSTRUMENTS);

type LineupProps = Readonly<{
  listing: Listing;
  /** Open positions the visitor can fill. */
  fits: readonly InstrumentId[];
}>;

/** Members are records, open positions are empty seats. */
export function Lineup({ listing, fits }: LineupProps) {
  return (
    <ul aria-label="Kadro" className="flex flex-wrap gap-x-4 gap-y-3 text-center text-sm leading-tight">
      {listing.members.map((member) => (
        <li key={member.name} className="flex w-18 flex-col items-center gap-1">
          <Vinyl className="size-14" />
          <span className="font-display font-bold">{nameOf(member.instrument)}</span>
          <span>{member.name}</span>
        </li>
      ))}
      {listing.openPositions.map((instrument) => {
        const isFit = fits.includes(instrument);
        return (
          <li key={instrument} className="flex w-18 flex-col items-center gap-1">
            <span
              aria-hidden="true"
              className={`grid size-14 place-items-center rounded-full border-2 border-dashed font-hand text-3xl font-bold ${
                isFit ? "border-ground bg-acid" : "border-ground/50"
              }`}
            >
              ?
            </span>
            <span className="font-display font-bold">{nameOf(instrument)}</span>
            <span className={isFit ? "font-bold" : ""}>{isFit ? "Sana göre" : "Aranıyor"}</span>
          </li>
        );
      })}
    </ul>
  );
}
