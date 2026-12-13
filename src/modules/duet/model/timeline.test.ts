import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { chordNotes } from "./chords";
import { duets } from "./duets";
import { beatSeconds, durationOf, positionAt } from "./timeline";

const [duet] = duets;
const at = (beats: number) => positionAt(duet, beats * beatSeconds(duet));

test("four clicks come before the first bar", () => {
  assert.deepEqual(at(0), { kind: "count-in", beatsLeft: 4 });
  assert.deepEqual(at(3.9), { kind: "count-in", beatsLeft: 1 });
  assert.deepEqual(at(4), { kind: "music", bar: 0, beat: 0, chord: "Am", nextChord: "F" });
});

test("chords repeat and the last bar has no next chord", () => {
  assert.deepEqual(at(4 + 5 * 4 + 2), { kind: "music", bar: 5, beat: 2, chord: "F", nextChord: "C" });
  const last = at(4 + duet.bars * 4 - 1);
  assert.ok(last.kind === "music" && last.nextChord === null);
  assert.deepEqual(at(4 + duet.bars * 4), { kind: "done" });
});

test("duration covers the count-in and every bar", () => {
  assert.equal(durationOf({ ...duet, bpm: 60, bars: 2 }), 12);
});

test("chords become triads", () => {
  assert.deepEqual(chordNotes("C"), [48, 52, 55]);
  assert.deepEqual(chordNotes("Am"), [57, 60, 64]);
  assert.throws(() => chordNotes("H"));
});

test("every duet has a backtrack file, known chords and two different roles", () => {
  for (const { id, audioSrc, chords, roles } of duets) {
    assert.ok(existsSync(`public${audioSrc}`), id);
    chords.forEach(chordNotes);
    assert.notEqual(roles[0], roles[1], id);
  }
});
