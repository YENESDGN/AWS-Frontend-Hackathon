import type { Artist, Song } from "@/modules/catalog";
import { isArrayOf, isRecord, isString } from "@/shared/lib/collections";
import type { GenreId } from "@/shared/music/vocabulary";
import type { DayKey } from "./day";

export type Discovery = Readonly<{ songId: string; day: DayKey }>;

export type SpinState = Readonly<{
  discoveries: readonly Discovery[];
  /** Demo only: how many days the jury has skipped ahead. */
  demoDayOffset: number;
}>;

export const initialSpinState: SpinState = { discoveries: [], demoDayOffset: 0 };

type PoolInput = Readonly<{
  songs: readonly Song[];
  preferredGenres: readonly GenreId[];
  discoveries: readonly Discovery[];
  /** Set when the visitor picks the genre; left out for a surprise. */
  genre?: GenreId;
}>;

/**
 * Songs of the picked genre, or a surprise from outside the user's genres.
 * Repeats are allowed only after everything was heard.
 */
export const candidatePool = ({ songs, preferredGenres, discoveries, genre }: PoolInput): readonly Song[] => {
  const inReach = songs.filter((song) => (genre ? song.genre === genre : !preferredGenres.includes(song.genre)));
  const heard = discoveries.map((discovery) => discovery.songId);
  const unheard = inReach.filter((song) => !heard.includes(song.id));
  return unheard.length > 0 ? unheard : inReach;
};

const LESSER_KNOWN_LIMIT = 5000;

/** Independent and lesser-known artists come up more often, but nobody is excluded. */
export const spinWeight = (artist: Artist | undefined): number => {
  if (!artist) return 1;
  return (artist.isIndependent ? 3 : 1) * (artist.monthlyListeners < LESSER_KNOWN_LIMIT ? 2 : 1);
};

/** `roll` is a random number in [0, 1), passed in so the choice stays testable. */
export const pickWeighted = <T>(
  items: readonly T[],
  weightOf: (item: T) => number,
  roll: number,
): T | undefined => {
  const total = items.reduce((sum, item) => sum + weightOf(item), 0);
  const target = roll * total;
  const reached = items.findIndex(
    (_, index) =>
      items.slice(0, index + 1).reduce((sum, item) => sum + weightOf(item), 0) > target,
  );
  return items.at(reached);
};

export const pickDailySong = ({
  artists,
  roll,
  ...pool
}: PoolInput & Readonly<{ artists: readonly Artist[]; roll: number }>): Song | undefined =>
  pickWeighted(
    candidatePool(pool),
    (song) => spinWeight(artists.find((artist) => artist.id === song.artistId)),
    roll,
  );

export const findDiscovery = (state: SpinState, day: DayKey): Discovery | undefined =>
  state.discoveries.find((discovery) => discovery.day === day);

/** Enforces one discovery per day, even if the action fires twice or in two tabs. */
export const recordDiscovery =
  (discovery: Discovery) =>
  (state: SpinState): SpinState =>
    findDiscovery(state, discovery.day)
      ? state
      : { ...state, discoveries: [...state.discoveries, discovery] };

export const skipToNextDay = (state: SpinState): SpinState => ({
  ...state,
  demoDayOffset: state.demoDayOffset + 1,
});

/** Drops stored songs that no longer exist in the catalog. */
export const keepKnownSongs = (state: SpinState, songs: readonly Song[]): SpinState => ({
  ...state,
  discoveries: state.discoveries.filter(({ songId }) => songs.some((song) => song.id === songId)),
});

const isDiscovery = (value: unknown): value is Discovery =>
  isRecord(value) && isString(value.songId) && isString(value.day);

export const isSpinState = (value: unknown): value is SpinState =>
  isRecord(value) &&
  Number.isInteger(value.demoDayOffset) &&
  isArrayOf(isDiscovery)(value.discoveries);
