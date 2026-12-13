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
    <section aria-label="Mini oynatıcı" className="sticky bottom-0 z-20 border-t border-ink/20 bg-panel">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-x-3 px-4 py-2 md:px-6">
        <Vinyl
          className={`size-11 animate-record intent-state ${isPlaying ? "" : "[animation-play-state:paused]"}`}
          labelClassName="fill-accent"
        />
        <p className="min-w-0 flex-1">
          <span className="block truncate font-display font-semibold">{track.title}</span>
          <span className="block truncate text-sm text-muted">{track.subtitle} · demo sesi</span>
        </p>
        <Button variant="solid" aria-label={action} onClick={() => play(track)}>
          <Icon size={18} />
        </Button>
        <Button aria-label="Oynatıcıyı kapat" onClick={close}>
          <X size={18} />
        </Button>
        {status === "error" ? (
          <p role="alert" className="w-full text-sm text-accent">
            Ses yüklenemedi. Bağlantını kontrol edip tekrar dene.
          </p>
        ) : (
          <div className="flex w-full items-center gap-3 text-xs text-muted tabular-nums">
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
