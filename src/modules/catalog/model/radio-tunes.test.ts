import assert from "node:assert/strict";
import { test } from "node:test";
import { GENRES } from "@/shared/music/vocabulary";
import { noteFrequency, TUNES } from "./radio-tunes";

test("every station has a jingle with enough bass notes", () => {
  for (const id of ["all" as const, ...GENRES.map(({ id }) => id)]) {
    const { lead, bass } = TUNES[id];
    assert.equal(bass.length, Math.ceil(lead.length / 4), id);
  }
});

test("MIDI notes turn into hertz", () => {
  assert.equal(noteFrequency(69), 440);
  assert.equal(noteFrequency(81), 880);
});
