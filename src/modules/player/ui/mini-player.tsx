"use client";

import { Pause, Play, RotateCcw, X } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Vinyl } from "@/shared/ui/vinyl";
import { usePlayer } from "../hooks/use-player";
import { formatTime } from "../model/playback";

export function MiniPlayer() {
  const { playback, play, seek, close } = usePlayer();
  const { track, status, time, duration } = playback;
  if (!track || track.hasOwnControls) return null;

  const isPlaying = status === "playing";
  const Icon = status === "error" ? RotateCcw : isPlaying ? Pause : Play;
  const action = status === "error" ? "Tekrar dene" : isPlaying ? "Duraklat" : "Oynat";

  return (
    <section aria-label="Mini oynatıcı" className="sticky bottom-[var(--tab-bar,0px)] z-20 bg-[#141414] shadow-[0_-8px_24px_#0007]">
      {/* Same stitched label as the logo. */}
      <div className="stitched mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-3 px-4 pt-3 pb-2 text-tape md:px-6">
        <Vinyl className={`size-12 animate-record intent-state ${isPlaying ? "" : "[animation-play-state:paused]"}`} />
        <p className="min-w-0 flex-1">
          <span className="block truncate font-display text-lg leading-tight font-bold text-ink">{track.title}</span>
          <span className="block truncate text-sm">{track.subtitle} · demo sesi</span>
        </p>
        <Button variant="solid" aria-label={action} onClick={() => play(track)}>
          <Icon size={18} />
        </Button>
        <Button aria-label="Oynatıcıyı kapat" onClick={close}>
          <X size={18} />
        </Button>
        {status === "error" ? (
          <p role="alert" className="w-full py-2 text-sm text-flame">
            Ses yüklenemedi. Bağlantını kontrol edip tekrar dene.
          </p>
        ) : (
          <div className="flex w-full items-center gap-3 font-mono text-xs font-bold tabular-nums">
            <span>{formatTime(time)}</span>
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.1}
              value={time}
              aria-label="Şarkıda konum"
              aria-valuetext={`${formatTime(time)} / ${formatTime(duration)}`}
              onChange={(event) => seek(Number(event.target.value))}
              className="min-h-11 w-full min-w-0"
            />
            <span>{formatTime(duration)}</span>
          </div>
        )}
      </div>
    </section>
  );
}
