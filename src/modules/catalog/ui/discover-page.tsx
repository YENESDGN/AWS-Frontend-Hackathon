"use client";

import { Search, Shuffle } from "lucide-react";
import { useState } from "react";
import { usePlayer } from "@/modules/player";
import { useLibrary } from "@/modules/profile";
import { CITIES, type CityId, type GenreId } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import { SelectField } from "@/shared/ui/select-field";
import { useShuffleSeed } from "../hooks/use-shuffle-seed";
import { buildFeed, type FeedItem, type FeedOrder } from "../model/feed";
import { artists, songs } from "../model/sample-data";
import { toTrack } from "../model/to-track";
import { FeedCard } from "./feed-card";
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
  const [hasStorageError, setStorageError] = useState(false);
  const { seed, reshuffle } = useShuffleSeed();
  const library = useLibrary();
  const player = usePlayer();
  const isSongPlaying = player.playback.status === "playing";

  const items = seed === undefined ? undefined : buildFeed({ artists, songs, filter: { query, genre, cityId }, order, seed });

  const isActive = (item: FeedItem) =>
    item.kind === "song"
      ? library.savedSongIds.includes(item.song.id)
      : library.followedArtistIds.includes(item.artist.id);

  const toggle = (item: FeedItem) => {
    const isSaved =
      item.kind === "song" ? library.toggleSaved(item.song.id) : library.toggleFollowed(item.artist.id);
    setStorageError(!isSaved);
  };

  const clearFilters = () => {
    setQuery("");
    setGenre(undefined);
    setCityId(undefined);
  };

  return (
    <div className="@container flex flex-col gap-5">
      <div>
        <h1 className="font-display text-3xl font-semibold">Keşfet</h1>
        <p className="mt-1 text-sm text-muted">Frekansını ayarla. Sanatçılar ve şarkılar kurgusal örnek veridir.</p>
      </div>

      <FrequencyDial value={genre} onChange={setGenre} isSongPlaying={isSongPlaying} onSound={player.interrupt} />

      <div className="grid gap-3 @lg:grid-cols-[1fr_14rem]">
        <label className="flex flex-col gap-1 text-sm text-muted">
          Ara
          <span className="flex min-h-11 items-center gap-2 rounded-lg border border-ink/25 bg-panel px-3 has-focus-visible:outline-2 has-focus-visible:outline-accent">
            <Search size={18} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Sanatçı veya şarkı"
              className="w-full min-w-0 bg-transparent text-base text-ink caret-accent outline-none placeholder:text-muted"
            />
          </span>
        </label>
        <SelectField label="Şehir" anyLabel="Tüm şehirler" options={CITIES} value={cityId} onChange={setCityId} />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Sıralama" className="flex flex-wrap gap-2">
          {ORDERS.map(({ id, label }) => (
            <Button key={id} aria-pressed={order === id} onClick={() => setOrder(id)}>
              {label}
            </Button>
          ))}
        </div>
        {order === "mixed" && (
          <Button onClick={reshuffle}>
            <Shuffle size={16} />
            Yeniden karıştır
          </Button>
        )}
      </div>

      <p role="status" className="text-sm text-muted">
        {items ? `${items.length} sonuç` : "Akış hazırlanıyor…"}
        {hasStorageError && " · Tarayıcı kaydı reddetti, seçimin saklanamadı."}
      </p>

      {items?.length === 0 ? (
        <div className="flex flex-col items-start gap-3 rounded-xl border border-ink/15 bg-panel p-6">
          <p className="font-display text-xl">Bu frekansta ses yok.</p>
          <p className="text-sm text-muted">Başka bir tür veya şehir dene.</p>
          <Button variant="solid" onClick={clearFilters}>
            Filtreleri temizle
          </Button>
        </div>
      ) : (
        <ul className="grid gap-3 @2xl:grid-cols-2">
          {items
            ? items.map((item) => {
                const track = item.kind === "song" ? toTrack(item.song, item.artist) : null;
                return (
                  <FeedCard
                    key={item.id}
                    item={item}
                    isActive={isActive(item)}
                    disabled={!library.isReady}
                    onToggle={() => toggle(item)}
                    onPlay={track ? () => player.play(track) : undefined}
                    isPlaying={isSongPlaying && player.playback.track?.id === track?.id}
                  />
                );
              })
            : Array.from({ length: 4 }, (_, index) => (
                <li key={index} aria-hidden="true" className="h-36 rounded-xl bg-panel" />
              ))}
        </ul>
      )}
    </div>
  );
}
