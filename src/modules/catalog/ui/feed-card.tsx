import { Check, Heart, Pause, Play, Plus } from "lucide-react";
import { CITIES, GENRES, labelOf, type GenreId } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import { Vinyl } from "@/shared/ui/vinyl";
import type { FeedItem } from "../model/feed";

const LABEL_COLORS: Readonly<Record<GenreId, string>> = {
  jazz: "fill-accent",
  rock: "fill-wine",
  electronic: "fill-ink",
  classical: "fill-muted",
  indie: "fill-accent/70",
  rap: "fill-ink/70",
  metal: "fill-muted/60",
  experimental: "fill-wine/70",
};

const releaseDate = new Intl.DateTimeFormat("tr-TR", { month: "long", year: "numeric", timeZone: "UTC" });

type FeedCardProps = Readonly<{
  item: FeedItem;
  /** Saved for songs, followed for artists. */
  isActive: boolean;
  disabled: boolean;
  onToggle: () => void;
  /** Absent for profiles and for songs without audio. */
  onPlay?: () => void;
  isPlaying: boolean;
}>;

/** Profiles and songs share one look, so the mixed feed reads as one list. */
export function FeedCard({ item, isActive, disabled, onToggle, onPlay, isPlaying }: FeedCardProps) {
  const { artist } = item;
  const isSong = item.kind === "song";
  const title = isSong ? item.song.title : artist.name;
  const genre = isSong ? item.song.genre : artist.genre;
  const Icon = isSong ? Heart : isActive ? Check : Plus;
  const action = isSong ? (isActive ? "Kaydedildi" : "Kaydet") : isActive ? "Takipte" : "Takip et";

  return (
    <li className="flex gap-3 rounded-xl border border-ink/15 bg-panel p-3">
      <Vinyl
        className={`size-16 ${isPlaying ? "animate-record intent-state" : ""}`}
        labelClassName={LABEL_COLORS[genre]}
      />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
        <h2 className="font-display text-lg leading-snug font-semibold wrap-anywhere">{title}</h2>
        <p className="text-sm text-muted">
          {isSong ? artist.name : artist.kind === "band" ? "Grup profili" : "Sanatçı profili"}
          {" · "}
          {labelOf(GENRES)(genre)}
          {" · "}
          {labelOf(CITIES)(artist.cityId)}
        </p>
        <p className="text-sm">
          {isSong ? `Yayın: ${releaseDate.format(new Date(item.song.releasedOn))}` : artist.bio}
        </p>
        {!isSong && (
          <p className="text-sm text-muted">{artist.monthlyListeners.toLocaleString("tr-TR")} aylık dinleyici</p>
        )}
        <div className="mt-1 flex flex-wrap gap-2">
          {onPlay && (
            <Button variant="solid" aria-label={`${title}: ${isPlaying ? "Duraklat" : "Dinle"}`} onClick={onPlay}>
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              {isPlaying ? "Duraklat" : "Dinle"}
            </Button>
          )}
          <Button
            aria-pressed={isActive}
            aria-label={`${title}: ${action}`}
            disabled={disabled}
            onClick={onToggle}
          >
            <Icon size={16} className={isSong && isActive ? "fill-current" : ""} />
            {action}
          </Button>
        </div>
      </div>
    </li>
  );
}
