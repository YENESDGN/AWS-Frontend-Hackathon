"use client";

import { artists, songs, type Artist, type Song } from "@/modules/catalog";
import { useProfile } from "@/modules/profile";
import { findById } from "@/shared/lib/collections";
import type { StoredValue } from "@/shared/lib/stored-value";
import { useStoredValue } from "@/shared/lib/use-stored-value";
import type { GenreId } from "@/shared/music/vocabulary";
import { addDays, type DayKey } from "../model/day";
import {
  candidatePool,
  findDiscovery,
  initialSpinState,
  isSpinState,
  keepKnownSongs,
  pickDailySong,
  recordDiscovery,
  skipToNextDay,
  type Discovery,
  type SpinState,
} from "../model/spin";
import { useToday } from "./use-today";

const SPIN: StoredValue<SpinState> = {
  key: "resonance:daily-spin",
  initial: initialSpinState,
  isValid: isSpinState,
};

export type DiscoveredSong = Readonly<{ day: DayKey; song: Song; artist: Artist }>;

export type SpinStatus =
  | Readonly<{ kind: "loading" }>
  /** `canSurprise` is false when the profile already covers every genre. */
  | Readonly<{ kind: "ready"; canSurprise: boolean }>
  | Readonly<{ kind: "completed"; discovery: DiscoveredSong }>;

const withDetails = ({ songId, day }: Discovery): readonly DiscoveredSong[] => {
  const song = findById(songs)(songId);
  const artist = song && findById(artists)(song.artistId);
  return song && artist ? [{ day, song, artist }] : [];
};

/** The only random step. Called from the spin action, never while rendering. */
const drawSong = (state: SpinState, preferredGenres: readonly GenreId[], genre?: GenreId): Song | undefined =>
  pickDailySong({
    songs,
    artists,
    preferredGenres,
    discoveries: state.discoveries,
    genre,
    roll: Math.random(),
  });

export function useDailySpin() {
  const { profile, isReady: isProfileReady } = useProfile();
  const { value, isReady, update } = useStoredValue(SPIN);
  const today = useToday();

  const state = keepKnownSongs(value, songs);
  const day = today && addDays(today, state.demoDayOffset);
  const preferredGenres = profile?.genres ?? [];
  const history = state.discoveries.flatMap(withDetails).toReversed();

  const getStatus = (): SpinStatus => {
    if (!isReady || !isProfileReady || !day) return { kind: "loading" };
    const discovery = history.find((item) => item.day === day);
    if (discovery) return { kind: "completed", discovery };
    const pool = candidatePool({ songs, preferredGenres, discoveries: state.discoveries });
    return { kind: "ready", canSurprise: pool.length > 0 };
  };

  /**
   * Picks and stores today's song, from one genre or as a surprise. Returns it at once, so the
   * record can turn towards it; undefined when there is nothing to pick or it cannot be stored.
   */
  const spin = (genre?: GenreId): Song | undefined => {
    if (!day || findDiscovery(state, day)) return undefined;
    const song = drawSong(state, preferredGenres, genre);
    if (!song) return undefined;
    const isStored = update((current) =>
      recordDiscovery({ songId: song.id, day })(keepKnownSongs(current, songs)),
    );
    return isStored ? song : undefined;
  };

  return { status: getStatus(), history, spin, skipToNextDay: () => update(skipToNextDay) };
}
