import { GenreArt } from "@/shared/ui/genre-art";
import { Vinyl } from "@/shared/ui/vinyl";
import type { FeedItem } from "../model/feed";
import { Sleeve } from "./sleeve";

/** Full-bleed picture of a feed item. A playing song puts its record on top of the sleeve. */
export function Cover({ item, isPlaying }: Readonly<{ item: FeedItem; isPlaying: boolean }>) {
  const { artist } = item;

  if (item.kind === "artist") {
    return (
      <div aria-hidden="true" className="@container relative flex aspect-square flex-col bg-paper p-[4%] pb-0 text-ground">
        <GenreArt genre={artist.genre} seed={artist.id} className="min-h-0 w-full flex-1" />
        <span className="truncate text-center font-hand text-[10cqw] leading-[1.6] font-bold">{artist.name}</span>
        <span className="tape absolute -top-[2%] left-[32%] h-[9%] w-[36%] rotate-3 bg-[#d9c79a]/90" />
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="relative overflow-hidden">
      <Sleeve title={item.song.title} artist={artist.name} genre={item.song.genre} />
      <div
        className={`absolute inset-[16%] transition-[translate,opacity] intent-continuity ${isPlaying ? "" : "translate-x-full opacity-0"}`}
      >
        <Vinyl className={`size-full drop-shadow-2xl ${isPlaying ? "animate-record intent-state" : ""}`} />
      </div>
    </div>
  );
}
