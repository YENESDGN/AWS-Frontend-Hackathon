import type { CityId, GenreId } from "@/shared/music/vocabulary";
import { filterArtists, foldText, newReleases, undergroundRadar } from "./discover";
import type { Artist, Song } from "./types";

export type FeedOrder = "mixed" | "radar" | "releases";

export type FeedFilter = Readonly<{ query?: string; genre?: GenreId; cityId?: CityId }>;

export type FeedItem =
  | Readonly<{ kind: "artist"; id: string; artist: Artist }>
  | Readonly<{ kind: "song"; id: string; artist: Artist; song: Song }>;

const artistItem = (artist: Artist): FeedItem => ({ kind: "artist", id: `artist:${artist.id}`, artist });

/** A song matches the query by its title or its artist's name, and is filtered by its own genre. */
const songItems = (
  songs: readonly Song[],
  artists: readonly Artist[],
  { query = "", genre, cityId }: FeedFilter,
): readonly FeedItem[] => {
  const needle = foldText(query);
  const inCity = filterArtists(artists, { cityId });
  return songs.flatMap((song) => {
    const artist = inCity.find(({ id }) => id === song.artistId);
    const isMatch =
      artist !== undefined &&
      (genre === undefined || song.genre === genre) &&
      (foldText(song.title).includes(needle) || foldText(artist.name).includes(needle));
    return isMatch ? [{ kind: "song" as const, id: `song:${song.id}`, artist, song }] : [];
  });
};

// FNV-1a: a small, stable hash so one seed always gives one order.
const hash = (text: string): number =>
  [...text].reduce((value, char) => Math.imul(value ^ char.charCodeAt(0), 16777619) >>> 0, 2166136261);

/** Seeded shuffle. Items keep their relative order when a filter removes others. */
export const shuffle = <T extends Readonly<{ id: string }>>(items: readonly T[], seed: number): readonly T[] =>
  items.toSorted((a, b) => hash(`${seed}:${a.id}`) - hash(`${seed}:${b.id}`));

export const buildFeed = (input: {
  artists: readonly Artist[];
  songs: readonly Song[];
  filter: FeedFilter;
  order: FeedOrder;
  seed: number;
}): readonly FeedItem[] => {
  const { artists, songs, filter, order, seed } = input;
  if (order === "radar") {
    const found = filterArtists(artists, filter);
    return undergroundRadar(found, found.length).map(artistItem);
  }
  const found = songItems(songs, artists, filter);
  if (order === "releases") {
    const ids = newReleases(found.flatMap((item) => (item.kind === "song" ? [item.song] : [])), found.length);
    return ids.flatMap((song) => found.filter((item) => item.id === `song:${song.id}`));
  }
  return shuffle([...filterArtists(artists, filter).map(artistItem), ...found], seed);
};
