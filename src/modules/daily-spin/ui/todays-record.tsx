import { ExternalLink, Heart } from "lucide-react";
import { HIGHLIGHT } from "@/modules/catalog";
import type { Playback } from "@/modules/player";
import { useLibrary } from "@/modules/profile";
import { CITIES, GENRES, labelOf } from "@/shared/music/vocabulary";
import { Button, ButtonLink } from "@/shared/ui/button";
import type { DiscoveredSong } from "../hooks/use-daily-spin";
import { streamingLinks } from "../model/links";
import { HighlightWave } from "./highlight-wave";

type TodaysRecordProps = Readonly<{
  discovery: DiscoveredSong;
  /** Null until this record is on the player. */
  playback: Playback | null;
  onNextDay: () => void;
}>;

export function TodaysRecord({ discovery, playback, onNextDay }: TodaysRecordProps) {
  const { song, artist } = discovery;
  const { savedSongIds, toggleSaved, isReady } = useLibrary();
  const isSaved = savedSongIds.includes(song.id);

  return (
    <article className="flex flex-col items-start gap-4">
      <div>
        <h3 className="misprint font-display text-4xl leading-tight font-bold tracking-tight md:text-5xl">{song.title}</h3>
        <p className="mt-2 text-muted">
          {artist.name} · {labelOf(GENRES)(song.genre)} · {labelOf(CITIES)(artist.cityId)}
        </p>
      </div>

      <HighlightWave isRevealed={playback !== null} time={playback?.time ?? 0} />
      <p role="status" className="min-h-5 text-sm text-flame">
        {playback &&
          (playback.status === "error"
            ? "Ses yüklenemedi."
            : `En çok dinlenen kısım: ${HIGHLIGHT.start}.–${HIGHLIGHT.end}. saniye (demo verisi)`)}
      </p>

      <div className="flex flex-wrap gap-2">
        <Button aria-pressed={isSaved} disabled={!isReady} onClick={() => toggleSaved(song.id)}>
          <Heart size={16} className={isSaved ? "fill-current" : ""} />
          {isSaved ? "Kaydedildi" : "Kaydet"}
        </Button>
        {streamingLinks(song.title, artist.name).map((link) => (
          <ButtonLink key={link.id} href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label}&apos;da ara
            <ExternalLink size={16} />
          </ButtonLink>
        ))}
        <Button onClick={onNextDay}>Demo: yeni güne geç</Button>
      </div>
      <p className="text-sm text-muted">Şarkı kurgusaldır, arama sonucunda farklı parçalar çıkabilir.</p>
    </article>
  );
}
