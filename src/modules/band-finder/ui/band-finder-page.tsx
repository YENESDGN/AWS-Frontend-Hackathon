"use client";

import { useState } from "react";
import { CITIES, GENRES, INSTRUMENTS } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { SelectField } from "@/shared/ui/select-field";
import { useBandBoard } from "../hooks/use-band-board";
import { EXPERIENCE_LEVELS, type ListingFilter } from "../model/listings";
import { ListingCard } from "./listing-card";

export function BandFinderPage() {
  const [filter, setFilter] = useState<ListingFilter>({});
  const [hasStorageError, setStorageError] = useState(false);
  const board = useBandBoard(filter);

  const narrow = (change: ListingFilter) => setFilter((current) => ({ ...current, ...change }));
  const keep = (isSaved: boolean) => setStorageError(!isSaved);

  return (
    <div className="@container flex flex-col gap-5">
      <div>
        <h1 className="font-display text-3xl font-semibold">Grup Bul</h1>
        <p className="mt-1 text-sm text-muted">
          Boş koltuğu olan grupları bul. Gruplar ve kişiler kurgusal örnek veridir.
        </p>
      </div>

      {board.isReady && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-ink/15 bg-panel p-4">
          <p className="min-w-0 flex-1 basis-56 text-sm">
            {board.hasProfile
              ? "Uyum yüzdesi profilindeki tür, enstrüman, şehir ve hedeften hesaplanır."
              : "Uyum yüzdesini görmek için bir profil gerekiyor."}
          </p>
          {board.hasProfile ? (
            <Button onClick={board.resetProfile}>Profili kaldır</Button>
          ) : (
            <Button variant="solid" onClick={board.startDemo}>
              Demo profille dene
            </Button>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 @2xl:grid-cols-4">
        <SelectField label="Aranan enstrüman" anyLabel="Hepsi" options={INSTRUMENTS} value={filter.instrument} onChange={(instrument) => narrow({ instrument })} />
        <SelectField label="Şehir" anyLabel="Tüm şehirler" options={CITIES} value={filter.cityId} onChange={(cityId) => narrow({ cityId })} />
        <SelectField label="Tür" anyLabel="Tüm türler" options={GENRES} value={filter.genre} onChange={(genre) => narrow({ genre })} />
        <SelectField label="Deneyim" anyLabel="Her düzey" options={EXPERIENCE_LEVELS} value={filter.experience} onChange={(experience) => narrow({ experience })} />
      </div>

      <p role="status" className="text-sm text-muted">
        {board.listings.length} ilan
        {hasStorageError && " · Tarayıcı kaydı reddetti, seçimin saklanamadı."}
      </p>

      {board.listings.length === 0 ? (
        <EmptyState title="Bu koşullarda ilan yok." hint="Filtrelerden birini gevşet." onClear={() => setFilter({})} />
      ) : (
        <ul className="grid gap-3 @2xl:grid-cols-2">
          {board.listings.map((item) => (
            <ListingCard
              key={item.listing.id}
              item={item}
              isRequested={board.requestedIds.includes(item.listing.id)}
              isSaved={board.savedIds.includes(item.listing.id)}
              disabled={!board.isReady}
              onRequest={() => keep(board.toggleRequest(item.listing.id))}
              onSave={() => keep(board.toggleSaved(item.listing.id))}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
