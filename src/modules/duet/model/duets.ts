// Backtrack data only. Who plays what, and when, lives in a separate partition file.
// Only type imports here: scripts/make-audio.mjs loads this file with plain Node.
import type { GenreId, InstrumentId } from "@/shared/music/vocabulary";

export type Duet = Readonly<{
  id: string;
  title: string;
  genre: GenreId;
  bpm: number;
  /** One chord per bar, repeated until `bars` are filled. */
  chords: readonly string[];
  bars: number;
  roles: readonly [InstrumentId, InstrumentId];
  /** Rendered from the fields above by `npm run audio`. */
  audioSrc: string;
}>;

export const duets: readonly Duet[] = [
  { id: "gece-otobusu", title: "Gece Otobüsü", genre: "indie", bpm: 90, chords: ["Am", "F", "C", "G"], bars: 16, roles: ["vocals", "guitar"], audioSrc: "/audio/duet-gece-otobusu.mp3" },
  { id: "mavi-saat", title: "Mavi Saat", genre: "jazz", bpm: 76, chords: ["Dm", "G", "C", "Am"], bars: 12, roles: ["vocals", "saxophone"], audioSrc: "/audio/duet-mavi-saat.mp3" },
  { id: "garaj-kapisi", title: "Garaj Kapısı", genre: "rock", bpm: 112, chords: ["E", "G", "A", "E"], bars: 16, roles: ["vocals", "guitar"], audioSrc: "/audio/duet-garaj-kapisi.mp3" },
];
