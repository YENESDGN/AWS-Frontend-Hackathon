"use client";

import { ArrowLeftRight, Pause, Play, SkipBack } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePlayer } from "@/modules/player";
import { GENRES, labelOf } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import { cueStateAt } from "../model/cues";
import { duets } from "../model/duets";
import { parts } from "../model/parts";
import { positionAt } from "../model/timeline";
import { BacktrackStatus } from "./backtrack-status";
import { PartPanel } from "./part-panel";

export function DuetPage() {
  const [duet, setDuet] = useState(duets[0]);
  const [isSwapped, setSwapped] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const { playback, play, seek, release } = usePlayer();

  const track = { id: `duet:${duet.id}`, title: duet.title, subtitle: "Düet altyapısı", src: duet.audioSrc, hasOwnControls: true };
  const isLoaded = playback.track?.id === track.id;
  const isPlaying = isLoaded && playback.status === "playing";
  const roles = isSwapped ? duet.roles.toReversed() : duet.roles;
  // Before the start both players see their first line, as during the count-in.
  const position = positionAt(duet, isLoaded ? playback.time : 0);
  const isDone = position.kind === "done";
  const startLabel = isDone ? "Baştan çal" : isLoaded && playback.time > 0 ? "Devam et" : "Başlat";

  const toggle = () => {
    // On a phone the chord and both parts must be on screen while playing.
    if (!isPlaying) stage.current?.scrollIntoView({ block: "start" });
    play(track);
  };

  // The backtrack stops when another duet is picked and when the page is left.
  useEffect(() => () => release(track.id), [release, track.id]);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-display text-3xl font-semibold">Düet</h1>
        <p className="mt-1 text-sm text-muted">
          İki kişi aynı ekranın karşısında, aynı altyapının üstüne canlı çalar. Kayıt yapılmaz. Sesler demodur.
        </p>
      </div>

      <div role="group" aria-label="Düet seç" className="flex flex-wrap gap-2">
        {duets.map((option) => (
          <Button key={option.id} aria-pressed={option.id === duet.id} onClick={() => setDuet(option)}>
            {option.title}
          </Button>
        ))}
      </div>

      <p className="text-sm text-muted">
        {labelOf(GENRES)(duet.genre)} · {duet.bpm} BPM · {duet.bars} ölçü
      </p>

      <div ref={stage} className="flex scroll-mt-3 flex-col gap-3">
        <BacktrackStatus duet={duet} playback={isLoaded ? playback : null} />

        <div className="grid w-full gap-3 md:grid-cols-2">
          {roles.map((instrument, index) => (
            <PartPanel
              key={instrument}
              person={index + 1}
              instrument={instrument}
              state={cueStateAt(parts[duet.id][instrument] ?? [], position)}
            />
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="solid" onClick={toggle}>
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            {isPlaying ? "Duraklat" : startLabel}
          </Button>
          <Button disabled={!isLoaded} onClick={() => seek(0)}>
            <SkipBack size={16} />
            Başa al
          </Button>
          <Button onClick={() => setSwapped((current) => !current)}>
            <ArrowLeftRight size={16} />
            Rolleri değiştir
          </Button>
        </div>
      </div>
    </div>
  );
}
