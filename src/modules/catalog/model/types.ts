import type { CityId, GenreId } from "@/shared/music/vocabulary";

export type Artist = Readonly<{
  id: string;
  name: string;
  kind: "solo" | "band";
  genre: GenreId;
  cityId: CityId;
  bio: string;
  isIndependent: boolean;
  monthlyListeners: number;
}>;

export type Song = Readonly<{
  id: string;
  title: string;
  artistId: string;
  genre: GenreId;
  /** ISO calendar day, e.g. "2026-11-20". */
  releasedOn: string;
  /** Null until a licensed audio file is added; the UI hides the play button then. */
  audioSrc: string | null;
}>;
