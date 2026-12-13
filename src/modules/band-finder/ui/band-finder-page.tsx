"use client";

import { useState } from "react";
import { CITIES, GENRES, INSTRUMENTS } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { PageTitle } from "@/shared/ui/page-title";
import { SelectField } from "@/shared/ui/select-field";
import { useBandBoard } from "../hooks/use-band-board";
import { EXPERIENCE_LEVELS, type ListingFilter } from "../model/listings";
import { ListingCard } from "./listing-card";

export function BandFinderPage() {
  const [filter, setFilter] = useState<ListingFilter>({});
  const board = useBandBoard(filter);

  const narrow = (change: ListingFilter) => setFilter((current) => ({ ...current, ...change }));

  return (
    <div className="@container flex flex-col gap-6">
      <PageTitle title="Grup Bul" note="boş koltuk senin.">
        Müzisyen arayan grupların ilanları tek duvarda. Gruplar ve kişiler kurgusal örnek veridir.
      </PageTitle>

      {board.isReady && (
        <div className="flex flex-wrap items-center gap-3 border-y-2 border-dashed border-ink/30 py-4">
          <p className="min-w-0 flex-1 basis-56">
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

      <div className="grid grid-cols-2 items-end gap-3 @2xl:grid-cols-4">
        <SelectField label="Enstrüman" anyLabel="Hepsi" options={INSTRUMENTS} value={filter.instrument} onChange={(instrument) => narrow({ instrument })} />
        <SelectField label="Şehir" anyLabel="Tüm şehirler" options={CITIES} value={filter.cityId} onChange={(cityId) => narrow({ cityId })} />
        <SelectField label="Tür" anyLabel="Tüm türler" options={GENRES} value={filter.genre} onChange={(genre) => narrow({ genre })} />
        <SelectField label="Deneyim" anyLabel="Her düzey" options={EXPERIENCE_LEVELS} value={filter.experience} onChange={(experience) => narrow({ experience })} />
      </div>

      <section aria-label="İlanlar" className="flex flex-col gap-3">
        <h2 role="status" className="font-mono text-sm font-bold">
          {board.listings.length} ilan
        </h2>
        {board.listings.length === 0 ? (
          <EmptyState title="Bu koşullarda ilan yok." hint="Filtrelerden birini gevşet." onClear={() => setFilter({})} />
        ) : (
          <ul className="grid gap-5 @3xl:grid-cols-2">
            {board.listings.map((item) => (
              <ListingCard key={item.listing.id} item={item} board={board} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
