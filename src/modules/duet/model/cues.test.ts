import assert from "node:assert/strict";
import { test } from "node:test";
import { cueStateAt } from "./cues";
import { duets } from "./duets";
import { parts } from "./parts";
import type { Position } from "./timeline";

const cues = [
  { bar: 0, bars: 2, text: "a" },
  { bar: 4, bars: 2, text: "b" },
];
const inBar = (bar: number): Position => ({ kind: "music", bar, beat: 0, chord: "C", nextChord: null });
const turnIn = (position: Position) => cueStateAt(cues, position).turn;

test("a part plays inside its cue, is warned one bar early and otherwise waits", () => {
  assert.equal(turnIn(inBar(0)), "play");
  assert.equal(turnIn(inBar(1)), "play");
  assert.equal(turnIn(inBar(2)), "wait");
  assert.equal(turnIn(inBar(3)), "next");
  assert.equal(turnIn(inBar(4)), "play");
  assert.equal(turnIn(inBar(6)), "wait");
});

test("the count-in announces a part that starts with the music", () => {
  const state = cueStateAt(cues, { kind: "count-in", beatsLeft: 4 });
  assert.equal(state.turn, "next");
  assert.equal(state.upcoming?.text, "a");
});

test("nothing is left after the end", () => {
  assert.deepEqual(cueStateAt(cues, { kind: "done" }), { turn: "wait", current: null, upcoming: null });
});

test("every duet has a vocal part, and cues for both roles fit without overlapping", () => {
  for (const { id, roles, bars } of duets) {
    assert.ok(roles.includes("vocals"), id);
    assert.deepEqual(Object.keys(parts[id]).toSorted(), roles.toSorted(), id);
    for (const list of Object.values(parts[id])) {
      let end = 0;
      for (const cue of list ?? []) {
        assert.ok(cue.bar >= end && cue.bars > 0, `${id}: ${cue.text}`);
        end = cue.bar + cue.bars;
      }
      assert.ok(end <= bars, id);
    }
  }
});
