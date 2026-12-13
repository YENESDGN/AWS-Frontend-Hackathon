import type { GenreId } from "@/shared/music/vocabulary";
import { GenreArt } from "@/shared/ui/genre-art";

type SleeveProps = Readonly<{ title: string; artist: string; genre: GenreId; className?: string }>;

/** Long names are set smaller, so they fit the width of the cover. */
const fit = (text: string, largest: number, width: number) => ({ fontSize: `${Math.min(largest, width / text.length)}cqw` });

/** Printed cover of a fictional release. Decorative: whoever shows it also writes the title. */
export function Sleeve({ title, artist, genre, className = "" }: SleeveProps) {
  return (
    <div aria-hidden="true" className={`@container relative aspect-square ${className}`}>
      <GenreArt genre={genre} seed={title} className="size-full" />
      <div className="absolute inset-x-[5%] bottom-[5%] flex flex-col items-start">
        <span
          className="max-w-full -rotate-2 truncate bg-ground px-[4cqw] font-display leading-[1.35] font-bold text-ink uppercase"
          style={fit(title, 13, 145)}
        >
          {title}
        </span>
        <span
          className="max-w-full -rotate-1 truncate bg-paper px-[3cqw] font-hand leading-[1.15] font-bold text-ground"
          style={fit(artist, 10, 185)}
        >
          {artist}
        </span>
      </div>
    </div>
  );
}
