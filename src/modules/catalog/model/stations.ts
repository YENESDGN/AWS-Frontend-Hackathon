import { GENRES, type GenreId, type Option } from "@/shared/music/vocabulary";

export type Station = Readonly<{ id: GenreId | undefined; label: string }>;

const genres: readonly Option<GenreId>[] = GENRES;

/** "Tümü" sits in the middle, so the dial starts centred and tunes both ways. */
export const STATIONS: readonly Station[] = [
  ...genres.slice(0, genres.length / 2),
  { id: undefined, label: "Tümü" },
  ...genres.slice(genres.length / 2),
];

export const LAST_STATION = STATIONS.length - 1;

/** Positions are station indexes; fractions lie between two stations. */
export const frequencyOf = (position: number): string => (88 + position * 2.5).toFixed(1);

/** 0 on a station, 1 exactly between two. */
export const noiseAt = (position: number): number => Math.abs(position - Math.round(position)) * 2;
