"use client";

import { Check, Heart, Pause, Play, UserPlus } from "lucide-react";
import { useFeedItem } from "../hooks/use-feed-item";
import type { FeedItem } from "../model/feed";
import { Cover } from "./cover";

const ROUND = "grid size-11 place-items-center rounded-full transition-[scale,background-color] intent-feedback hover:scale-110 active:scale-95 disabled:opacity-50";

type FeedTileProps = Readonly<{
  item: FeedItem;
  /** Takes four cells of the grid instead of one. */
  isFeatured: boolean;
}>;

/** One square of the explore grid: the picture is the content, the controls lie on top of it. */
export function FeedTile({ item, isFeatured }: FeedTileProps) {
  const { title, isReady, isPlaying, togglePlay, isKept, keepLabel, toggleKept, hasError } = useFeedItem(item);
  const KeepIcon = item.kind === "song" ? Heart : isKept ? Check : UserPlus;

  return (
    <li className={`relative ${isFeatured ? "col-span-2 row-span-2" : ""}`}>
      <h3 className="sr-only">{item.kind === "song" ? `${title}, ${item.artist.name}` : title}</h3>
      <Cover item={item} isPlaying={isPlaying} />
      {togglePlay && (
        <button
          type="button"
          aria-label={`${title}: ${isPlaying ? "Duraklat" : "Dinle"}`}
          onClick={togglePlay}
          className="absolute inset-0 grid place-items-center"
        >
          <span className={`${ROUND} bg-acid text-ground shadow-[0_2px_10px_#0009] ${isFeatured ? "scale-150" : ""}`}>
            {isPlaying ? <Pause size={20} className="fill-current" /> : <Play size={20} className="fill-current" />}
          </span>
        </button>
      )}
      <button
        type="button"
        aria-pressed={isKept}
        aria-label={`${title}: ${keepLabel}`}
        disabled={!isReady}
        onClick={toggleKept}
        className={`absolute top-2 right-2 ${ROUND} ${isKept ? "bg-[#ff4455] text-ground" : "bg-ground/80 text-ink"}`}
      >
        <KeepIcon size={20} className={item.kind === "song" && isKept ? "fill-current" : ""} />
      </button>
      {hasError && (
        <p role="alert" className="absolute inset-x-2 top-14 bg-ground p-2 text-sm">
          Tarayıcı kaydı reddetti.
        </p>
      )}
    </li>
  );
}
