import { isArrayOf, isRecord, isString, toggle } from "@/shared/lib/collections";

/** Holds ids only, so the library does not depend on catalog data. */
export type Library = Readonly<{
  savedSongIds: readonly string[];
  followedArtistIds: readonly string[];
}>;

export const emptyLibrary: Library = { savedSongIds: [], followedArtistIds: [] };

const toggleIn =
  (list: keyof Library) =>
  (id: string) =>
  (library: Library): Library => ({ ...library, [list]: toggle(id)(library[list]) });

export const toggleSavedSong = toggleIn("savedSongIds");
export const toggleFollowedArtist = toggleIn("followedArtistIds");

export const isLibrary = (value: unknown): value is Library =>
  isRecord(value) &&
  isArrayOf(isString)(value.savedSongIds) &&
  isArrayOf(isString)(value.followedArtistIds);
