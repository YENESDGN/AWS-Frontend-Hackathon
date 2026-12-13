import { ExternalLink, Heart, Pause, Play } from "lucide-react";
import { HIGHLIGHT, toTrack } from "@/modules/catalog";
import { usePlayer } from "@/modules/player";
import { useLibrary } from "@/modules/profile";
import { CITIES, GENRES, labelOf } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import { Vinyl } from "@/shared/ui/vinyl";
import type { DiscoveredSong } from "../hooks/use-daily-spin";
import { streamingLinks } from "../model/links";
import { HighlightWave } from "./highlight-wave";

export function TodaysRecord({ discovery }: { discovery: DiscoveredSong }) {
  const { song, artist } = discovery;
  const { playback, play } = usePlayer();
  const { savedSongIds, toggleSaved, isReady } = useLibrary();

  const full = toTrack(song, artist);
  const track = full && { ...full, id: `daily:${song.id}`, clip: HIGHLIGHT };
  const isLoaded = track !== null && playback.track?.id === track.id;
  const isPlaying = isLoaded && playback.status === "playing";
  const isSaved = savedSongIds.includes(song.id);

  return (
    <article className="flex flex-col items-center gap-4 rounded-2xl border border-ink/15 bg-panel p-5 text-center">
      <Vinyl className={`size-40 ${isPlaying ? "animate-record intent-state" : ""}`} labelClassName="fill-accent" />
      <div>
        <h2 className="font-display text-3xl font-semibold">{song.title}</h2>
        <p className="text-muted">
          {artist.name} · {labelOf(GENRES)(song.genre)} · {labelOf(CITIES)(artist.cityId)}
        </p>
      </div>

      <HighlightWave isRevealed={isLoaded} time={isLoaded ? playback.time : 0} />
      <p role="status" className="min-h-5 text-sm text-accent">
        {isLoaded &&
          (playback.status === "error"
            ? "Ses yüklenemedi."
            : `En çok dinlenen kısım: ${HIGHLIGHT.start}.–${HIGHLIGHT.end}. saniye (demo verisi)`)}
      </p>

      <div className="flex flex-wrap justify-center gap-2">
        {track && (
          <Button variant="solid" onClick={() => play(track)}>
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            {isPlaying ? "Duraklat" : "En sevilen kısmı dinle"}
          </Button>
        )}
        <Button aria-pressed={isSaved} disabled={!isReady} onClick={() => toggleSaved(song.id)}>
          <Heart size={16} className={isSaved ? "fill-current" : ""} />
          {isSaved ? "Kaydedildi" : "Kaydet"}
        </Button>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {streamingLinks(song.title, artist.name).map((link) => (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/25 px-4 text-sm font-semibold transition-colors intent-feedback hover:border-accent hover:text-accent"
          >
            {link.label}&apos;da ara
            <ExternalLink size={16} />
          </a>
        ))}
      </div>
      <p className="text-xs text-muted">Şarkı kurgusaldır, arama sonucunda farklı parçalar çıkabilir.</p>
    </article>
  );
}
