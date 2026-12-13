import { Bookmark, Send, Undo2 } from "lucide-react";
import { CITIES, GENRES, INSTRUMENTS, labelOf } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import { Vinyl } from "@/shared/ui/vinyl";
import { EXPERIENCE_LEVELS, type RankedListing } from "../model/listings";

const instrumentName = labelOf(INSTRUMENTS);

type ListingCardProps = Readonly<{
  item: RankedListing;
  isRequested: boolean;
  isSaved: boolean;
  disabled: boolean;
  onRequest: () => void;
  onSave: () => void;
}>;

export function ListingCard({ item, isRequested, isSaved, disabled, onRequest, onSave }: ListingCardProps) {
  const { listing, result, fits } = item;
  const reasons = result
    ? [
        fits.length > 0 && `Aradıkları ${fits.map(instrumentName).join(", ").toLocaleLowerCase("tr")} sende var`,
        result.sharedGenres.length > 0 && `Ortak tür: ${result.sharedGenres.map(labelOf(GENRES)).join(", ")}`,
        result.criteria.some(({ key, ratio }) => key === "location" && ratio === 1) && "Aynı şehir",
      ].filter(Boolean)
    : [];

  return (
    <li className="flex flex-col gap-3 rounded-xl border border-ink/15 bg-panel p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-display text-xl font-semibold wrap-anywhere">{listing.band}</h2>
          <p className="text-sm text-muted">
            {labelOf(GENRES)(listing.genre)} · {labelOf(CITIES)(listing.cityId)} ·{" "}
            {labelOf(EXPERIENCE_LEVELS)(listing.experience)}
          </p>
        </div>
        {result && (
          <p className="shrink-0 text-right">
            <span className="font-display text-3xl font-semibold text-accent tabular-nums">%{result.percent}</span>
            <span className="block text-xs text-muted">uyum</span>
          </p>
        )}
      </div>

      <p className="text-sm">{listing.about}</p>

      <ul aria-label="Kadro" className="flex flex-wrap gap-3">
        {listing.members.map((member) => (
          <li key={member.name} className="flex w-16 flex-col items-center gap-1 text-center text-xs">
            <Vinyl className="size-12" labelClassName="fill-accent" />
            <span className="font-semibold">{instrumentName(member.instrument)}</span>
            <span className="text-muted">{member.name}</span>
          </li>
        ))}
        {listing.openPositions.map((instrument) => (
          <li key={instrument} className="flex w-16 flex-col items-center gap-1 text-center text-xs">
            <span
              aria-hidden="true"
              className={`size-12 rounded-full border-2 border-dashed ${fits.includes(instrument) ? "border-accent bg-wine/60" : "border-ink/40"}`}
            />
            <span className="font-semibold">{instrumentName(instrument)}</span>
            <span className={fits.includes(instrument) ? "text-accent" : "text-muted"}>
              {fits.includes(instrument) ? "Sana göre" : "Aranıyor"}
            </span>
          </li>
        ))}
      </ul>

      {reasons.length > 0 && <p className="text-sm text-muted">{reasons.join(" · ")}</p>}

      <div className="mt-auto flex flex-wrap items-center gap-2">
        <Button
          variant={isRequested ? "quiet" : "solid"}
          aria-label={`${listing.band}: ${isRequested ? "İsteği geri al" : "Katılım isteği gönder"}`}
          disabled={disabled}
          onClick={onRequest}
        >
          {isRequested ? <Undo2 size={16} /> : <Send size={16} />}
          {isRequested ? "İsteği geri al" : "Katılım isteği gönder"}
        </Button>
        <Button aria-pressed={isSaved} aria-label={`${listing.band}: ilanı kaydet`} disabled={disabled} onClick={onSave}>
          <Bookmark size={16} className={isSaved ? "fill-current" : ""} />
          {isSaved ? "Kaydedildi" : "Kaydet"}
        </Button>
        {isRequested && <p className="w-full text-sm text-accent">İstek gönderildi, yanıt bekliyor (demo).</p>}
      </div>
    </li>
  );
}
