import type { CSSProperties, ReactNode } from "react";
import { hash } from "@/shared/lib/hash";
import type { GenreId } from "@/shared/music/vocabulary";

const NIGHT = "#14091c";

/** Three-ink prints, all from the poster palette. */
const INKS = [
  { back: "var(--color-ember)", main: NIGHT, spark: "var(--color-acid)" },
  { back: "var(--color-acid)", main: NIGHT, spark: "var(--color-ember)" },
  { back: "var(--color-teal)", main: "#f6ff95", spark: "var(--color-ember)" },
  { back: "var(--color-paper)", main: "#c23a12", spark: "var(--color-navy)" },
  { back: "var(--color-navy)", main: "#ff4455", spark: "var(--color-ink)" },
  { back: "#3b1a4d", main: "var(--color-flame)", spark: "var(--color-acid)" },
] as const;

const WAVE_ROWS = [22, 32, 42, 52, 62, 72].map((y, row) =>
  Array.from({ length: 41 }, (_, step) => {
    const envelope = Math.exp(-(((step - 20) / 9) ** 2));
    const height = envelope * (9 + 8 * Math.abs(Math.sin(step * 1.3 + row * 2.1)));
    return `${10 + step * 2},${(y - height).toFixed(1)}`;
  }).join(" "),
);

const SPIKES = Array.from({ length: 28 }, (_, index) => {
  const angle = (index * Math.PI) / 14;
  const radius = index % 2 ? 17 : 34 + (index % 3) * 8;
  return `${(50 + radius * Math.sin(angle)).toFixed(1)},${(44 - radius * Math.cos(angle)).toFixed(1)}`;
}).join(" ");

const F_HOLE = "M43 18c-11-2-14 9-12 24s3 33-11 30";

/** One motif per genre, so a cover tells its genre before it is read. */
const MOTIFS: Readonly<Record<GenreId, ReactNode>> = {
  jazz: (
    <>
      <circle cx="64" cy="36" r="28" fill="var(--main)" />
      <path d="M8 66a28 28 0 0 1 56 0z" fill="var(--spark)" />
      <path d="M8 80q10-12 20 0t20 0 20 0 20 0" fill="none" stroke="var(--main)" strokeWidth="5" />
    </>
  ),
  rock: (
    <>
      <path d="M66 0 24 50h22L34 92 84 34H58z" fill="var(--spark)" />
      <path d="M60 0 18 50h22L28 92 78 34H52z" fill="var(--main)" />
    </>
  ),
  electronic: WAVE_ROWS.map((points, row) => (
    <polyline
      key={points}
      points={points}
      fill="var(--back)"
      stroke={row === 2 ? "var(--spark)" : "var(--main)"}
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  )),
  classical: (
    <>
      {[45, 48.5, 52, 55.5].map((x) => (
        <path key={x} d={`M${x} 0v100`} stroke="var(--spark)" strokeWidth="1" />
      ))}
      {[undefined, "matrix(-1 0 0 1 100 0)"].map((transform, side) => (
        <g key={side} transform={transform} fill="none" stroke="var(--main)" strokeWidth="6" strokeLinecap="round">
          <path d={F_HOLE} />
          <path d="M44 22h.1M19 68h.1" strokeWidth="13" />
        </g>
      ))}
    </>
  ),
  indie: (
    <>
      <circle cx="50" cy="42" r="28" fill="var(--main)" />
      {[38, 45, 51, 56, 60].map((y, index) => (
        <path key={y} d={`M20 ${y}h60`} stroke="var(--back)" strokeWidth={1 + index * 0.6} />
      ))}
      <path d="M0 78 12 58l7 8 13-18 11 20 9-7 12 8 12-22 10 14 14-9v48H0z" fill="var(--spark)" />
    </>
  ),
  rap: (
    <>
      {[52, 30, 64, 18, 44, 72, 36].map((y, index) => (
        <rect key={index} x={6 + index * 13} y={y} width="10" height={100 - y} fill={index === 3 ? "var(--spark)" : "var(--main)"} />
      ))}
    </>
  ),
  metal: (
    <>
      <polygon points={SPIKES} fill="var(--spark)" transform="translate(3 3)" />
      <polygon points={SPIKES} fill="var(--main)" />
      <circle cx="50" cy="44" r="8" fill="var(--back)" />
    </>
  ),
  experimental: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M16 62C86 50 60 22 32 38s14 34 46 14-2-44-34-26-22 50 22 46"
        stroke="var(--main)"
        strokeWidth="4.5"
      />
      <path d="M78 12l2 11 11 3-11 3-3 12-2-12-11-3 11-3z" stroke="var(--spark)" strokeWidth="3" />
    </g>
  ),
};

type GenreArtProps = Readonly<{
  genre: GenreId;
  /** Picks the inks: the same seed is always printed in the same colours. */
  seed: string;
  className?: string;
}>;

/** Halftone poster print. Decorative. */
export function GenreArt({ genre, seed, className = "" }: GenreArtProps) {
  const { back, main, spark } = INKS[hash(seed) % INKS.length];
  const inks = { "--back": back, "--main": main, "--spark": spark, backgroundColor: back } as CSSProperties;

  return (
    <div aria-hidden="true" className={`relative overflow-hidden ${className}`} style={inks}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="size-full">
        {MOTIFS[genre]}
      </svg>
      <div className="halftone absolute inset-0 text-[#14091c] opacity-30 [mask-image:linear-gradient(200deg,black,transparent_70%)]" />
    </div>
  );
}
