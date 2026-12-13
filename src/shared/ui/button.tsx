import Link from "next/link";
import type { ComponentProps } from "react";

const VARIANTS = {
  /** Stitched acid sticker: the one main action of its block. */
  solid:
    "stitched -rotate-1 bg-acid text-ground shadow-[0_0_0_2px_#15101b,4px_4px_0_var(--color-ember)] hover:bg-white active:translate-0.5 active:shadow-[0_0_0_2px_#15101b,1px_1px_0_var(--color-ember)]",
  quiet:
    "border border-ink/40 bg-panel text-ink hover:border-white hover:bg-white hover:text-ground aria-pressed:border-acid aria-pressed:bg-acid aria-pressed:text-ground",
  /** For paper grounds. */
  ink: "border border-ground/50 text-ground hover:bg-ground hover:text-ink aria-pressed:bg-ground aria-pressed:text-ink",
} as const;

type Look = { variant?: keyof typeof VARIANTS };

/** 44 px touch target lives here, once. */
const buttonClass = ({ variant = "quiet" }: Look, className = "") =>
  `inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[3px] px-4 font-display text-[0.9375rem] font-semibold tracking-wide transition intent-feedback disabled:opacity-50 ${VARIANTS[variant]} ${className}`;

export function Button({ variant, className, type = "button", ...props }: ComponentProps<"button"> & Look) {
  return <button type={type} className={buttonClass({ variant }, className)} {...props} />;
}

/** Looks like a button, goes to a page. */
export function ButtonLink({ variant, className, ...props }: ComponentProps<typeof Link> & Look) {
  return <Link className={buttonClass({ variant }, className)} {...props} />;
}
