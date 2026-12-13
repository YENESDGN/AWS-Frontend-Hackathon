import { Bookmark, Send, Undo2 } from "lucide-react";
import { useState } from "react";
import { CITIES, GENRES, INSTRUMENTS, labelOf } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import type { BandBoard } from "../hooks/use-band-board";
import { EXPERIENCE_LEVELS, type RankedListing } from "../model/listings";
import { Lineup } from "./lineup";

const instrumentName = labelOf(INSTRUMENTS);

const reasonsOf = ({ result, fits }: RankedListing): readonly string[] =>
  result
    ? [
        ...(fits.length > 0
          ? [`Aradıkları ${fits.map(instrumentName).join(", ").toLocaleLowerCase("tr")} sende var`]
          : []),
        ...(result.sharedGenres.length > 0
          ? [`Ortak tür: ${result.sharedGenres.map(labelOf(GENRES)).join(", ")}`]
          : []),
        ...(result.criteria.some(({ key, ratio }) => key === "location" && ratio === 1) ? ["Aynı şehir"] : []),
      ]
    : [];

/** A "musician wanted" flyer, taped to the wall. */
export function ListingCard({ item, board }: Readonly<{ item: RankedListing; board: BandBoard }>) {
  const [hasError, setError] = useState(false);
  const { listing, result, fits } = item;
  const isRequested = board.requestedIds.includes(listing.id);
  const isSaved = board.savedIds.includes(listing.id);
  const reasons = reasonsOf(item);

  return (
    <li>
      <article className="relative mt-3 flex h-[calc(100%-0.75rem)] flex-col gap-4 bg-paper p-4 pt-6 text-ground shadow-[0_8px_22px_#0008] md:p-6 md:pt-7">
        <span aria-hidden="true" className="tape absolute -top-3 left-1/3 h-7 w-1/3 rotate-2 bg-[#d9c79a]/90" />
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-3xl leading-tight font-bold tracking-tight wrap-anywhere">{listing.band}</h3>
            <p className="mt-1 font-mono text-sm font-bold">
              {labelOf(GENRES)(listing.genre)} / {labelOf(CITIES)(listing.cityId)} /{" "}
              {labelOf(EXPERIENCE_LEVELS)(listing.experience)}
            </p>
          </div>
          {result && (
            <p className="shrink-0 rotate-3 bg-acid px-3 py-1 text-center font-display leading-none font-bold shadow-[2px_2px_0_var(--color-ember)]">
              <span className="text-2xl tabular-nums">%{result.percent}</span>
              <span className="block pb-0.5 text-xs">uyum</span>
            </p>
          )}
        </div>

        <p className="font-hand text-2xl leading-tight font-bold">{listing.about}</p>

        <Lineup listing={listing} fits={fits} />

        {reasons.length > 0 && <p className="text-sm">{reasons.join(" · ")}</p>}

        <div className="mt-auto flex flex-wrap items-center gap-3 border-t-2 border-dashed border-ground/30 pt-4">
          <Button
            variant={isRequested ? "ink" : "solid"}
            aria-label={`${listing.band}: ${isRequested ? "İsteği geri al" : "Katılım isteği gönder"}`}
            disabled={!board.isReady}
            onClick={() => setError(!board.toggleRequest(listing.id))}
          >
            {isRequested ? <Undo2 size={16} /> : <Send size={16} />}
            {isRequested ? "İsteği geri al" : "Katılım isteği gönder"}
          </Button>
          <Button
            variant="ink"
            aria-pressed={isSaved}
            aria-label={`${listing.band}: ilanı kaydet`}
            disabled={!board.isReady}
            onClick={() => setError(!board.toggleSaved(listing.id))}
          >
            <Bookmark size={16} className={isSaved ? "fill-current" : ""} />
            {isSaved ? "Kaydedildi" : "Kaydet"}
          </Button>
          {(isRequested || hasError) && (
            <p role="status" className="w-full text-sm font-semibold text-rust">
              {hasError ? "Tarayıcı kaydı reddetti, seçimin saklanamadı." : "İstek gönderildi, yanıt bekliyor (demo)."}
            </p>
          )}
        </div>
      </article>
    </li>
  );
}
