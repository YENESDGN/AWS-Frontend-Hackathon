"use client";

import { Search, Shuffle } from "lucide-react";
import { useState } from "react";
import { usePlayer } from "@/modules/player";
import { CITIES, type CityId, type GenreId } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { PageTitle } from "@/shared/ui/page-title";
import { SelectField } from "@/shared/ui/select-field";
import { useShuffleSeed } from "../hooks/use-shuffle-seed";
import { buildFeed, type FeedOrder } from "../model/feed";
import { artists, songs } from "../model/sample-data";
import { FeedTile } from "./feed-tile";
import { FrequencyDial } from "./frequency-dial";

const ORDERS: readonly Readonly<{ id: FeedOrder; label: string }>[] = [
  { id: "mixed", label: "Karışık" },
  { id: "radar", label: "Yeraltı radarı" },
  { id: "releases", label: "Yeni çıkanlar" },
];

export function DiscoverPage() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState<GenreId>();
  const [cityId, setCityId] = useState<CityId>();
  const [order, setOrder] = useState<FeedOrder>("mixed");
  const { seed, reshuffle } = useShuffleSeed();
  const { playback, interrupt } = usePlayer();

  const items = seed === undefined ? undefined : buildFeed({ artists, songs, filter: { query, genre, cityId }, order, seed });

  const clearFilters = () => {
    setQuery("");
    setGenre(undefined);
    setCityId(undefined);
  };

  return (
    <div className="flex flex-col gap-6">
      <PageTitle title="Keşfet" note="frekansını ayarla.">
        Kadranı çevir, türler arasında gez. Sanatçılar ve şarkılar kurgusal örnek veridir.
      </PageTitle>

      <div className="grid items-start gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-8">
        <aside aria-label="Radyo ve filtreler" className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-6">
          <FrequencyDial value={genre} onChange={setGenre} isSongPlaying={playback.status === "playing"} onSound={interrupt} />

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
            <label className="flex min-w-0 flex-col gap-1 font-mono text-sm font-bold">
              Ara
              <span className="flex min-h-11 items-center gap-2 rounded-[3px] border border-ink/40 bg-panel px-3 has-focus-visible:outline-3 has-focus-visible:outline-white">
                <Search size={18} className="shrink-0" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="İsim yaz"
                  className="w-full min-w-0 bg-transparent font-sans text-base font-normal text-ink caret-acid outline-none placeholder:text-muted"
                />
              </span>
            </label>
            <SelectField label="Şehir" anyLabel="Tüm şehirler" options={CITIES} value={cityId} onChange={setCityId} />
          </div>

          <div role="group" aria-label="Sıralama" className="flex flex-wrap gap-2">
            {ORDERS.map(({ id, label }) => (
              <Button key={id} aria-pressed={order === id} onClick={() => setOrder(id)}>
                {label}
              </Button>
            ))}
            {order === "mixed" && (
              <Button aria-label="Yeniden karıştır" onClick={reshuffle}>
                <Shuffle size={18} />
              </Button>
            )}
          </div>
        </aside>

        <section aria-label="Sonuçlar" className="@container flex min-w-0 flex-col gap-3">
          <h2 role="status" className="font-mono text-sm font-bold">
            {items ? `${items.length} sonuç` : "Akış hazırlanıyor…"}
          </h2>

          {items?.length === 0 ? (
            <EmptyState title="Bu frekansta ses yok." hint="Başka bir tür veya şehir dene." onClear={clearFilters} />
          ) : (
            <ul className="grid grid-flow-dense grid-cols-2 gap-1.5 @2xl:grid-cols-3 @5xl:grid-cols-4">
              {items
                ? items.map((item, index) => <FeedTile key={item.id} item={item} isFeatured={index % 9 === 0} />)
                : Array.from({ length: 8 }, (_, index) => (
                    <li key={index} aria-hidden="true" className="aspect-square bg-panel/85" />
                  ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
