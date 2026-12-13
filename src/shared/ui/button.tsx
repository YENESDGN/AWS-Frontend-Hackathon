import type { ComponentProps } from "react";

const VARIANTS = {
  solid: "bg-wine text-ink hover:bg-wine/80",
  quiet: "border border-ink/25 text-ink hover:border-accent hover:text-accent",
} as const;

type ButtonProps = ComponentProps<"button"> & { variant?: keyof typeof VARIANTS };

/** 44 px touch target lives here, once. */
export function Button({ variant = "quiet", className = "", type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors intent-feedback disabled:opacity-50 aria-pressed:border-wine aria-pressed:bg-wine aria-pressed:text-ink ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
