import type { Track } from "@/modules/player";
import type { Artist, Song } from "./types";

/** Null when the song has no audio file, so the UI hides the play button. */
export const toTrack = (song: Song, artist: Artist): Track | null =>
  song.audioSrc === null ? null : { id: song.id, title: song.title, subtitle: artist.name, src: song.audioSrc };
