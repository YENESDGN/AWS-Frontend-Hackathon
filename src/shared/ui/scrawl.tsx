import type { ReactNode } from "react";

/** Brush-underlined handwriting, the second voice of every headline. */
export function Scrawl({ children }: { children: ReactNode }) {
  return (
    <em className="brush inline-block -rotate-4 font-hand text-[1.12em] leading-none font-bold text-flame not-italic [text-shadow:2px_2px_#130d18]">
      {children}
    </em>
  );
}
