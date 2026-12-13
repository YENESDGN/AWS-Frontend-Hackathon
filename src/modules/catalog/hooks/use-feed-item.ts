"use client";

import { useState } from "react";
import { usePlayer } from "@/modules/player";
import { useLibrary } from "@/modules/profile";
import type { FeedItem } from "../model/feed";
import { toTrack } from "../model/to-track";

/** Playing and keeping one feed item. Keeping means saving a song or following an artist. */
export function useFeedItem(item: FeedItem) {
  const { playback, play } = usePlayer();
  const library = useLibrary();
  const [hasError, setError] = useState(false);
  const { artist } = item;
  const isSong = item.kind === "song";
  const track = isSong ? toTrack(item.song, artist) : null;
  const isKept = isSong ? library.savedSongIds.includes(item.song.id) : library.followedArtistIds.includes(artist.id);

  return {
    title: isSong ? item.song.title : artist.name,
    genre: isSong ? item.song.genre : artist.genre,
    isReady: library.isReady,
    isPlaying: track !== null && playback.track?.id === track.id && playback.status === "playing",
    /** Absent for profiles and for songs without audio. */
    togglePlay: track ? () => play(track) : undefined,
    isKept,
    keepLabel: isSong ? (isKept ? "Kaydedildi" : "Kaydet") : isKept ? "Takipte" : "Takip et",
    toggleKept: () => setError(!(isSong ? library.toggleSaved(item.song.id) : library.toggleFollowed(artist.id))),
    /** The browser refused to store the last choice. */
    hasError,
  };
}
