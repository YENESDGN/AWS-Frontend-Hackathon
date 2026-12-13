"use client";

import type { StoredValue } from "@/shared/lib/stored-value";
import { useStoredValue } from "@/shared/lib/use-stored-value";
import {
  emptyLibrary,
  isLibrary,
  toggleFollowedArtist,
  toggleSavedSong,
  type Library,
} from "../model/library";

const LIBRARY: StoredValue<Library> = {
  key: "resonance:library",
  initial: emptyLibrary,
  isValid: isLibrary,
};

export function useLibrary() {
  const { value: library, isReady, update } = useStoredValue(LIBRARY);

  return {
    ...library,
    isReady,
    toggleSaved: (songId: string) => update(toggleSavedSong(songId)),
    toggleFollowed: (artistId: string) => update(toggleFollowedArtist(artistId)),
  };
}
