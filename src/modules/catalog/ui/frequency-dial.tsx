import { Volume2, VolumeX } from "lucide-react";
import type { GenreId } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import { Vinyl } from "@/shared/ui/vinyl";
import { useRadioSound, type RadioLink } from "../hooks/use-radio-sound";
import { useTuner } from "../hooks/use-tuner";
import { frequencyOf, LAST_STATION, STATIONS } from "../model/stations";

const THUMB = "[&::-webkit-slider-thumb]:size-20 [&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:size-20";

type FrequencyDialProps = Readonly<{
  value: GenreId | undefined;
  onChange: (genre: GenreId | undefined) => void;
}> &
  RadioLink;

/** Genre filter drawn as a radio: drag the knob, the scale slides under the needle. */
export function FrequencyDial({ value, onChange, ...link }: FrequencyDialProps) {
  const sound = useRadioSound(link);
  const { position, station, noise, isDragging, tune, grab, release } = useTuner({
    genre: value,
    onChange,
    onStatic: sound.hiss,
    onArrive: sound.play,
  });

  return (
    <section aria-label="Frekans ayarı" className="w-full">
      {/* The scale is printed on torn orange paper, as on the landing page. */}
      <div className="relative -rotate-1 overflow-hidden rounded-[3px] bg-ember pt-3 pb-3 text-ground lg:pt-5 shadow-[0_10px_30px_#0008]">
        <div aria-hidden="true" className="halftone absolute inset-0 opacity-25 [mask-image:linear-gradient(115deg,black,transparent_35%_65%,black)]" />
        <p
          aria-hidden="true"
          className="relative flex items-baseline justify-center gap-3 lg:flex-col lg:items-center lg:gap-0"
          style={{ filter: `blur(${noise * 2}px)` }}
        >
          <span className="font-display text-5xl leading-tight font-bold tracking-tight tabular-nums lg:text-6xl">
            {frequencyOf(position)}
            <span className="ml-1 font-mono text-sm tracking-normal">MHz</span>
          </span>
          <span className="-rotate-3 font-hand text-4xl leading-none font-bold">{station.label}</span>
        </p>

        <div aria-hidden="true" className="relative mt-2 h-14 lg:mt-4">
          <div
            className={`absolute left-1/2 flex ${isDragging ? "" : "transition-transform intent-continuity"}`}
            style={{ transform: `translateX(${-6 * position - 3}rem)` }}
          >
            {STATIONS.map(({ label }, index) => (
              <div key={label} className="flex w-24 shrink-0 flex-col items-center gap-1">
                <span className="font-mono text-xs font-bold tabular-nums">{frequencyOf(index)}</span>
                <span className="h-4 w-full bg-[repeating-linear-gradient(90deg,var(--color-ground)_0_1.5px,transparent_1.5px_12px)]" />
                <span className="font-display text-xs font-bold">{label}</span>
              </div>
            ))}
          </div>
          <span className="absolute top-4 left-1/2 h-6 w-1 -translate-x-1/2 bg-acid shadow-[0_0_0_2px_var(--color-ground)]" />
        </div>

        <div
          aria-hidden="true"
          className="texture-static pointer-events-none absolute inset-0 mix-blend-screen"
          style={{ backgroundPosition: `${position * 97}px 0`, opacity: noise * 0.45 }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-ember via-transparent to-ember"
        />
      </div>

      <div className="mt-2 flex items-center gap-4">
        <div className="relative h-20 flex-1">
          <span aria-hidden="true" className="absolute inset-x-10 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-ink/30" />
          <input
            type="range"
            min={0}
            max={LAST_STATION}
            step={0.01}
            value={position}
            aria-label="Frekans"
            aria-valuetext={`${frequencyOf(position)} MHz, ${station.label}`}
            onPointerDown={grab}
            onPointerUp={release}
            onPointerCancel={release}
            onChange={(event) => tune(Number(event.target.value))}
            className={`peer absolute inset-0 z-10 w-full cursor-grab touch-pan-y appearance-none opacity-0 active:cursor-grabbing ${THUMB}`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 size-20 rounded-full peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white peer-active:scale-105 ${isDragging ? "" : "transition-[left,scale] intent-continuity"}`}
            style={{ left: `calc((100% - 5rem) * ${position / LAST_STATION})` }}
          >
            <span className="block size-full" style={{ rotate: `${(position - LAST_STATION / 2) * 90}deg` }}>
              <Vinyl className="size-full drop-shadow-lg" labelClassName="fill-acid" />
            </span>
          </span>
        </div>
        <Button aria-label={sound.isMuted ? "Radyo sesini aç" : "Radyo sesini kapat"} onClick={sound.toggleMuted}>
          {sound.isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </Button>
      </div>
    </section>
  );
}
