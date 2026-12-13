"use client";

import { Heart, Pause, Play } from "lucide-react";
import { CITIES, GENRES, labelOf } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import { GenreArt } from "@/shared/ui/genre-art";
import { useFeedItem } from "../hooks/use-feed-item";
import type { FeedItem } from "../model/feed";
import { Cover } from "./cover";

const releaseDate = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", timeZone: "UTC" });

/** A release as a social post: who, the picture, what you can do with it. */
export function FeedPost({ item }: Readonly<{ item: Extract<FeedItem, { kind: "song" }> }>) {
  const { title, genre, isReady, isPlaying, togglePlay, isKept, keepLabel, toggleKept, hasError } = useFeedItem(item);
  const { artist, song } = item;

  return (
    <li>
      <article className="overflow-hidden rounded-[3px] bg-panel">
        <header className="flex items-center gap-3 p-3 md:px-4">
          <GenreArt genre={artist.genre} seed={artist.id} className="size-11 shrink-0 rounded-full ring-2 ring-ember ring-offset-2 ring-offset-panel" />
          <p className="min-w-0 leading-tight">
            <span className="block truncate font-display text-lg font-bold">{artist.name}</span>
            <span className="text-sm text-muted">
              {labelOf(CITIES)(artist.cityId)} · {releaseDate.format(new Date(song.releasedOn))}
            </span>
          </p>
        </header>
        <Cover item={item} isPlaying={isPlaying} />
        <div className="flex flex-wrap items-center gap-3 p-3 md:p-4">
          {togglePlay && (
            <Button variant="solid" aria-label={`${title}: ${isPlaying ? "Duraklat" : "Dinle"}`} onClick={togglePlay}>
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              {isPlaying ? "Duraklat" : "Dinle"}
            </Button>
          )}
          <Button aria-pressed={isKept} aria-label={`${title}: ${keepLabel}`} disabled={!isReady} onClick={toggleKept}>
            <Heart size={18} className={isKept ? "fill-current" : ""} />
            {keepLabel}
          </Button>
          <p className="w-full">
            <strong className="font-display text-lg">{title}</strong> · {labelOf(GENRES)(genre)}. {artist.bio}
          </p>
          {hasError && (
            <p role="alert" className="w-full text-sm text-flame">
              Tarayıcı kaydı reddetti, seçimin saklanamadı.
            </p>
          )}
        </div>
      </article>
    </li>
  );
}
