import type { CityId, GenreId } from "@/shared/music/vocabulary";
import type { Artist, Song } from "./types";

export type ArtistFilter = Readonly<{
  query?: string;
  genre?: GenreId;
  cityId?: CityId;
}>;

/** Makes "IŞIK", "ışık" and "isik" equal, so people can search without Turkish letters. */
export const foldText = (text: string): string =>
  text
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("ı", "i")
    .trim();

type Predicate<T> = (item: T) => boolean;

const every =
  <T>(...predicates: readonly Predicate<T>[]): Predicate<T> =>
  (item) =>
    predicates.every((matches) => matches(item));

/** An unset filter matches everything. */
const equals =
  <T, K extends keyof T>(key: K, expected: T[K] | undefined): Predicate<T> =>
  (item) =>
    expected === undefined || item[key] === expected;

const nameIncludes = (query = ""): Predicate<Artist> => {
  const needle = foldText(query);
  return (artist) => foldText(artist.name).includes(needle);
};

export const filterArtists = (artists: readonly Artist[], filter: ArtistFilter): readonly Artist[] =>
  artists.filter(
    every(
      nameIncludes(filter.query),
      equals<Artist, "genre">("genre", filter.genre),
      equals<Artist, "cityId">("cityId", filter.cityId),
    ),
  );

/** Independent artists, least heard first. */
export const undergroundRadar = (artists: readonly Artist[], limit: number): readonly Artist[] =>
  artists
    .filter((artist) => artist.isIndependent)
    .toSorted((a, b) => a.monthlyListeners - b.monthlyListeners)
    .slice(0, limit);

export const newReleases = (songs: readonly Song[], limit: number): readonly Song[] =>
  songs.toSorted((a, b) => b.releasedOn.localeCompare(a.releasedOn)).slice(0, limit);
