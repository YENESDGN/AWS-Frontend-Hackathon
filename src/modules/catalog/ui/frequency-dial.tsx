import { Volume2, VolumeX } from "lucide-react";
import { useRef, useState } from "react";
import { GENRES, type GenreId } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import { Vinyl } from "@/shared/ui/vinyl";
import { useRadioSound, type RadioLink } from "../hooks/use-radio-sound";

/** "Tümü" sits in the middle, so the knob starts centred and tunes both ways. */
const STATIONS = [
  ...GENRES.slice(0, GENRES.length / 2),
  { id: undefined, label: "Tümü" },
  ...GENRES.slice(GENRES.length / 2),
];

const LAST = STATIONS.length - 1;

const frequencyOf = (position: number): string => (88 + position * 2.5).toFixed(1);

// Turbulence noise, shown while the needle is between two stations.
const STATIC =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='s'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9 .45' numOctaves='2'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23s)'/%3E%3C/svg%3E\")";

const THUMB = "[&::-webkit-slider-thumb]:size-20 [&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:size-20";

type FrequencyDialProps = Readonly<{
  value: GenreId | undefined;
  onChange: (genre: GenreId | undefined) => void;
}> &
  RadioLink;

/** Genre filter drawn as a radio: drag the knob, the scale slides under the needle. */
export function FrequencyDial({ value, onChange, ...link }: FrequencyDialProps) {
  const selected = STATIONS.findIndex(({ id }) => id === value);
  const [drag, setDrag] = useState<number | null>(null);
  const isHeld = useRef(false);
  const hasMoved = useRef(false);
  const sound = useRadioSound(link);
  const position = drag ?? selected;
  /** 0 on a station, 1 exactly between two. */
  const noise = Math.abs(position - Math.round(position)) * 2;

  const tune = (next: number) => {
    // Arrow keys move the input by a tiny step: treat any such nudge as "next station".
    const isNudge = !isHeld.current && Math.abs(next - selected) < 1;
    const target = isNudge ? selected + Math.sign(next - selected) : Math.round(next);
    setDrag(isHeld.current ? next : null);
    onChange(STATIONS[target].id);
    if (isHeld.current) {
      hasMoved.current = true;
      sound.hiss(0.25 + Math.abs(next - target) * 1.5, next);
    } else if (target !== selected) {
      sound.play(STATIONS[target].id);
    }
  };

  const release = () => {
    isHeld.current = false;
    setDrag(null);
    if (hasMoved.current) sound.play(value);
    hasMoved.current = false;
  };

  return (
    <section aria-label="Frekans ayarı" className="mx-auto w-full max-w-2xl">
      <div className="relative overflow-hidden rounded-2xl bg-wine pt-4 pb-3 shadow-[0_24px_60px_-24px_var(--color-wine)]">
        <p aria-hidden="true" className="text-center" style={{ filter: `blur(${noise * 2}px)` }}>
          <span className="font-display text-5xl font-semibold tabular-nums">{frequencyOf(position)}</span>
          <span className="ml-1 text-sm">MHz</span>
          <span className="block font-display text-2xl">{STATIONS[Math.round(position)].label}</span>
        </p>

        <div aria-hidden="true" className="relative mt-3 h-14">
          <div
            className={`absolute left-1/2 flex ${drag === null ? "transition-transform intent-continuity" : ""}`}
            style={{ transform: `translateX(${-6 * position - 3}rem)` }}
          >
            {STATIONS.map((station, index) => (
              <div key={station.label} className="flex w-24 shrink-0 flex-col items-center gap-1">
                <span className="text-xs tabular-nums">{frequencyOf(index)}</span>
                <span className="h-4 w-full bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_1px,transparent_1px_12px)] opacity-40" />
                <span className="text-xs font-semibold">{station.label}</span>
              </div>
            ))}
          </div>
          <span className="absolute inset-y-4 left-1/2 w-0.5 -translate-x-1/2 bg-ink" />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-screen"
          style={{ backgroundImage: STATIC, backgroundPosition: `${position * 97}px 0`, opacity: noise * 0.3 }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-wine via-transparent to-wine"
        />
      </div>

      <div className="relative mt-4 h-20">
        <span aria-hidden="true" className="absolute inset-x-10 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-ink/20" />
        <input
          type="range"
          min={0}
          max={LAST}
          step={0.01}
          value={position}
          aria-label="Frekans"
          aria-valuetext={`${frequencyOf(position)} MHz, ${STATIONS[Math.round(position)].label}`}
          onPointerDown={() => (isHeld.current = true)}
          onPointerUp={release}
          onPointerCancel={release}
          onChange={(event) => tune(Number(event.target.value))}
          className={`peer absolute inset-0 z-10 w-full cursor-grab touch-pan-y appearance-none opacity-0 active:cursor-grabbing ${THUMB}`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 size-20 rounded-full peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent peer-active:scale-105 ${drag === null ? "transition-[left,scale] intent-continuity" : ""}`}
          style={{ left: `calc((100% - 5rem) * ${position / LAST})` }}
        >
          <span className="block size-full" style={{ rotate: `${(position - LAST / 2) * 90}deg` }}>
            <Vinyl className="size-full drop-shadow-lg" labelClassName="fill-accent" />
          </span>
        </span>
      </div>
      <div className="mt-2 flex flex-col items-center gap-2">
        <p className="text-center text-sm text-muted">Plağı sağa sola sürükle ya da ok tuşlarını kullan.</p>
        <Button onClick={sound.toggleMuted}>
          {sound.isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          {sound.isMuted ? "Radyo sesi kapalı" : "Radyo sesi açık"}
        </Button>
      </div>
    </section>
  );
}
