import type { ReactNode } from "react";
import { GENRES } from "@/shared/music/vocabulary";
import { SLICE } from "../model/wheel";

type RecordWheelProps = Readonly<{
  /** Degrees, see turnTo. */
  rotation: number;
  isSpinning: boolean;
  /** Grooves keep turning while a song plays; the printed genres stay where they landed. */
  isPlaying: boolean;
  onSettled: () => void;
  /** Sits on the label in the middle. */
  children: ReactNode;
}>;

// The sheen of the record on the landing page.
const SHEEN =
  "bg-[conic-gradient(from_30deg,#08070a,#25252b_8%,#77747a_13%,#151419_19%,#040305_31%,#291019_43%,#a53749_46%,#080608_50%,#060609_57%,#565358_64%,#111_72%,#08070a_90%,#59242c_94%,#08070a)]";

/** A record with the genres printed around its rim. The one under the needle is chosen. */
export function RecordWheel({ rotation, isSpinning, isPlaying, onSettled, children }: RecordWheelProps) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-60 md:max-w-72 @2xl:max-w-md">
      <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute -inset-[4%] size-[108%] overflow-visible fill-none stroke-acid" strokeLinecap="round">
        <path d="M54 1Q92 3 99 42 103 66 86 86M76 8Q94 20 98 38" strokeWidth="0.6" />
        <path d="M88 4l1.4 7.5 8 1.6-8 1.7L87 22l-.8-7.4-7.4-2 7.6-1z" strokeWidth="1" />
      </svg>
      <div aria-hidden="true" className={`absolute inset-0 rounded-full border-4 border-[#111] shadow-[0_0_0_1px_#999,0_14px_50px_#000a] ${SHEEN}`} />
      <div
        aria-hidden="true"
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget) onSettled();
        }}
        className={`relative size-full transition-[rotate] ${isSpinning ? "intent-spin" : "intent-guidance"}`}
        style={{ rotate: `${rotation}deg` }}
      >
        <svg viewBox="0 0 400 400" className="size-full">
          <g className={`origin-center ${isPlaying ? "animate-record intent-state" : ""}`}>
            {[144, 136, 128, 120, 112, 104, 96, 88].map((radius, index) => (
              <circle
                key={radius}
                cx="200"
                cy="200"
                r={radius}
                className={`fill-none ${index % 3 ? "stroke-ink/20" : "stroke-acid/35"}`}
                strokeDasharray={`${150 + index * 37} ${6 + index}`}
              />
            ))}
          </g>
          {GENRES.map(({ id, label }, index) => (
            <text
              key={id}
              x="200"
              y="46"
              textAnchor="middle"
              transform={`rotate(${index * SLICE} 200 200)`}
              className="fill-ink font-display text-[20px] font-bold"
            >
              {label}
            </text>
          ))}
        </svg>
      </div>
      <span aria-hidden="true" className="absolute -top-3 left-1/2 h-[9%] w-1.5 -translate-x-1/2 bg-acid shadow-[0_0_0_2px_var(--color-ground)]" />
      <div className="absolute inset-[29%] rounded-full bg-[#ff4455] p-[4%] shadow-[0_0_0_6px_#09080a]">{children}</div>
    </div>
  );
}
