"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { HIGHLIGHT, toTrack } from "@/modules/catalog";
import { usePlayer } from "@/modules/player";
import { GENRES, labelOf, type GenreId } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import { useDailySpin, type DiscoveredSong } from "../hooks/use-daily-spin";
import { turnTo } from "../model/wheel";
import { RecordWheel } from "./record-wheel";
import { TodaysRecord } from "./todays-record";

const FULL_TURNS = 4;

const trackOf = ({ song, artist }: DiscoveredSong) => {
  const track = toTrack(song, artist);
  return track && { ...track, id: `daily:${song.id}`, clip: HIGHLIGHT };
};

/** Today's record: leave it to chance or pick a genre, turn it, then play it from its label. */
export function DailyRecord() {
  const { status, spin, skipToNextDay } = useDailySpin();
  const { playback, play } = usePlayer();
  const [choice, setChoice] = useState<GenreId>();
  const [turned, setTurned] = useState<number>();
  const [isSpinning, setSpinning] = useState(false);
  const [hasError, setError] = useState(false);

  const discovery = status.kind === "completed" ? status.discovery : null;
  const isRevealed = discovery !== null && !isSpinning;
  const track = isRevealed ? trackOf(discovery) : null;
  const isLoaded = track !== null && playback.track?.id === track.id;
  const isPlaying = isLoaded && playback.status === "playing";
  const canSpin = status.kind === "ready" && (choice !== undefined || status.canSurprise);
  // A record found on an earlier visit is already lying on its genre.
  const rotation = turned ?? (discovery ? turnTo(0, discovery.song.genre) : 0);

  const choose = (genre: GenreId | undefined) => {
    setChoice(genre);
    if (genre) setTurned(turnTo(rotation, genre));
  };

  const turn = () => {
    const song = spin(choice);
    setError(!song);
    if (!song) return;
    setTurned(turnTo(rotation, song.genre, FULL_TURNS));
    setSpinning(true);
  };

  const label = isPlaying ? "Duraklat" : "Dinle";

  return (
    <div className="@container">
      <div className="grid items-center gap-6 @2xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] @3xl:gap-14">
        <RecordWheel
          rotation={rotation}
          isSpinning={isSpinning}
          isPlaying={isPlaying}
          onSettled={() => setSpinning(false)}
        >
          <button
            type="button"
            disabled={isSpinning || (!track && !canSpin)}
            onClick={() => (track ? play(track) : turn())}
            className="flex size-full flex-col items-center justify-center gap-1 rounded-full bg-[radial-gradient(circle,#ff9a3d_5%,#f46428_60%,#e05914)] font-display text-2xl font-bold text-ground transition-[scale,filter] intent-feedback hover:scale-105 hover:brightness-110 active:scale-95 disabled:scale-100"
          >
            {track && (isPlaying ? <Pause size={28} /> : <Play size={28} />)}
            {track ? label : isSpinning ? "Dönüyor" : "Çevir"}
          </button>
        </RecordWheel>

        {isRevealed ? (
          <TodaysRecord discovery={discovery} playback={isLoaded ? playback : null} onNextDay={skipToNextDay} />
        ) : (
          <fieldset disabled={isSpinning || status.kind === "loading"} className="flex min-w-0 flex-col gap-4">
            <legend className="mb-3 font-display text-4xl leading-tight font-bold tracking-tight">
              {choice ? `${labelOf(GENRES)(choice)} plağı çevir` : "Şansına bırak"}
            </legend>
            <p className="max-w-md">
              Rastgele bırakırsan alıştığın türlerin dışından bir şarkı gelir. İstersen türü sen seç, sonra plağın
              ortasına bas.
            </p>
            {/* One swipeable row on phones, so the page below stays close. */}
            <div className="-m-1 flex gap-2 overflow-x-auto p-1 md:flex-wrap">
              <Button aria-pressed={choice === undefined} onClick={() => choose(undefined)}>
                Rastgele
              </Button>
              {GENRES.map(({ id, label: name }) => (
                <Button key={id} aria-pressed={choice === id} onClick={() => choose(id)}>
                  {name}
                </Button>
              ))}
            </div>
            <p role="status" className="min-h-5 text-sm text-flame">
              {status.kind === "ready" && !status.canSurprise && !choice && "Bütün türler profilinde var, bir tür seç."}
              {hasError && "Tarayıcı kaydı reddetti, plak saklanamadı."}
            </p>
          </fieldset>
        )}
      </div>
    </div>
  );
}
