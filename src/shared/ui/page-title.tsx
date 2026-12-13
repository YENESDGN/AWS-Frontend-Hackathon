import type { ReactNode } from "react";
import { Scrawl } from "./scrawl";

type PageTitleProps = Readonly<{
  title: string;
  /** Handwritten next to the title. */
  note: string;
  children: ReactNode;
}>;

/** Poster headline over a scrap of torn print, the signature every page shares with the landing page. */
export function PageTitle({ title, note, children }: PageTitleProps) {
  return (
    <div className="relative isolate pb-2">
      <div aria-hidden="true" className="absolute -top-24 -right-8 -z-10 h-24 w-36 rotate-[163deg] md:hidden lg:top-12 lg:-right-4 lg:block lg:h-28 lg:w-52">
        <div className="torn size-full bg-ember/85 text-ground">
          <div className="halftone size-full opacity-75" />
        </div>
        <div className="torn absolute top-2/3 -left-6 h-1/4 w-full -rotate-30 bg-[repeating-linear-gradient(90deg,var(--color-ground)_0_1px,transparent_1px_4px),linear-gradient(var(--color-acid),var(--color-acid))]" />
      </div>
      <h1 className="misprint font-display lg:max-w-[calc(100%-14rem)] text-[clamp(2.75rem,7vw,4.75rem)] leading-[1.12] font-bold tracking-[-0.035em]">
        {title} <Scrawl>{note}</Scrawl>
      </h1>
      <p className="mt-5 max-w-[58ch] leading-relaxed">{children}</p>
    </div>
  );
}
