// Renders all dummy audio: one loop per genre and one backtrack per duet. `npm run audio`.
// Needs ffmpeg. The output is committed, so builds and deploys do not.
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { noteFrequency, TUNES } from "../src/modules/catalog/model/radio-tunes.ts";
import { HIGHLIGHT } from "../src/modules/catalog/model/highlight.ts";
import { chordNotes } from "../src/modules/duet/model/chords.ts";
import { duets } from "../src/modules/duet/model/duets.ts";

const RATE = 22050;
const WAVES = {
  sine: (p) => Math.sin(2 * Math.PI * p),
  square: (p) => (p % 1 < 0.5 ? 0.5 : -0.5),
  sawtooth: (p) => (p % 1) - 0.5,
  triangle: (p) => 2 * Math.abs(2 * (p % 1) - 1) - 1,
};

/** Writes the notes into one mono MP3 of the given length. */
const save = (name, seconds, notes) => {
  const samples = new Float32Array(Math.ceil(RATE * seconds));
  for (const { wave, midi, at, length, volume } of notes) {
    const first = Math.floor(at * RATE);
    const count = Math.min(Math.floor(length * RATE), samples.length - first);
    for (let i = 0; i < count; i++) {
      const envelope = Math.min(1, i / (0.02 * RATE)) * (1 - i / count) ** 2;
      samples[first + i] += WAVES[wave]((i * noteFrequency(midi)) / RATE) * envelope * volume;
    }
  }
  const pcm = Buffer.from(Int16Array.from(samples, (v) => Math.max(-1, Math.min(1, v)) * 32000).buffer);
  execFileSync(
    "ffmpeg",
    ["-y", "-loglevel", "error", "-f", "s16le", "-ar", `${RATE}`, "-ac", "1", "-i", "pipe:0", "-b:a", "64k", `public/audio/${name}.mp3`],
    { input: pcm },
  );
};

const LOOP_SECONDS = 20;

const loopNotes = ({ wave, step, lead, bass }) => {
  const bar = step * lead.length;
  const notes = Array.from({ length: Math.ceil(LOOP_SECONDS / bar) }, (_, pass) => [
    ...lead.flatMap((midi, i) =>
      midi === null ? [] : [{ wave, midi, at: pass * bar + i * step, length: step * 1.8, volume: 0.25 }],
    ),
    ...bass.map((midi, i) => ({ wave: "triangle", midi, at: pass * bar + i * step * 4, length: step * 4, volume: 0.4 })),
  ]).flat();
  // The chorus: the same notes doubled an octave up, so the highlight is audible.
  const chorus = notes
    .filter(({ at }) => at >= HIGHLIGHT.start && at < HIGHLIGHT.end)
    .map((note) => ({ ...note, midi: note.midi + 12, volume: note.volume * 0.8 }));
  return [...notes, ...chorus];
};

// Timing matches src/modules/duet/model/timeline.ts: a count-in bar, then 4 beats per bar.
const backtrackNotes = ({ bpm, chords, bars }) => {
  const beat = 60 / bpm;
  const click = (at, midi, volume) => ({ wave: "square", midi, at, length: 0.05, volume });
  const countIn = [0, 1, 2, 3].map((i) => click(i * beat, i === 0 ? 96 : 91, 0.5));
  const music = Array.from({ length: bars }, (_, bar) => {
    const start = (4 + bar * 4) * beat;
    const notes = chordNotes(chords[bar % chords.length]);
    return [
      ...notes.map((midi) => ({ wave: "sine", midi: midi + 12, at: start, length: beat * 4, volume: 0.12 })),
      ...[0, 2].map((i) => ({ wave: "triangle", midi: notes[0] - 12, at: start + i * beat, length: beat * 2, volume: 0.4 })),
      ...[0, 1, 2, 3].map((i) => click(start + i * beat, 103, 0.06)),
    ];
  });
  return [...countIn, ...music.flat()];
};

mkdirSync("public/audio", { recursive: true });
for (const [id, tune] of Object.entries(TUNES)) {
  if (id !== "all") save(id, LOOP_SECONDS, loopNotes(tune));
}
for (const duet of duets) {
  save(duet.audioSrc.slice("/audio/".length, -".mp3".length), ((4 + duet.bars * 4) * 60) / duet.bpm, backtrackNotes(duet));
}
