import { GENRES, type GenreId } from "@/shared/music/vocabulary";

/** Degrees between two genres printed around the record. */
export const SLICE = 360 / GENRES.length;

const restOf = (genre: GenreId): number => -GENRES.findIndex(({ id }) => id === genre) * SLICE;

/**
 * Rotation that brings a genre under the needle, starting from `from` degrees.
 * It takes the shorter way round, plus `turns` full turns.
 */
export const turnTo = (from: number, genre: GenreId, turns = 0): number => {
  const distance = restOf(genre) - from;
  const shortest = distance - 360 * Math.round(distance / 360);
  return from + shortest - turns * 360;
};
