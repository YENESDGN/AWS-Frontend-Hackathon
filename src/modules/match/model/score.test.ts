import assert from "node:assert/strict";
import { test } from "node:test";
import type { MusicProfile } from "@/modules/profile";
import { people } from "./sample-people";
import { rankMatches, scoreMatch, WEIGHTS } from "./score";

const guitarist: MusicProfile = {
  role: "musician",
  genres: ["rock", "indie"],
  cityId: "elazig",
  goals: ["band"],
  instruments: ["guitar"],
  seeking: ["drums"],
};
const drummer: MusicProfile = { ...guitarist, instruments: ["drums"], seeking: ["guitar"] };
const listener: MusicProfile = { ...guitarist, role: "listener", instruments: [], seeking: [] };

const weightsOf = (me: MusicProfile, other: MusicProfile) =>
  scoreMatch(me, other).criteria.map(({ key, weight }) => [key, Math.round(weight * 1000) / 10]);

test("weights add up to 100", () => {
  assert.equal(Object.values(WEIGHTS).reduce((sum, weight) => sum + weight, 0), 100);
});

test("a perfect musical fit scores 100 and explains why", () => {
  const result = scoreMatch(guitarist, drummer);
  assert.equal(result.percent, 100);
  assert.deepEqual(result.sharedGenres, ["rock", "indie"]);
  assert.deepEqual(result.complementaryInstruments, ["drums"]);
});

test("listeners are scored without instruments, the rest is rescaled", () => {
  assert.deepEqual(weightsOf(listener, drummer), [["genre", 57.1], ["location", 21.4], ["goals", 21.4]]);
  assert.equal(scoreMatch(listener, listener).percent, 100);
});

test("each criterion contributes exactly its weight", () => {
  const stranger: MusicProfile = { ...drummer, genres: ["classical"], cityId: "izmir", goals: ["jam"] };
  assert.equal(scoreMatch(guitarist, stranger).percent, 30);
  assert.equal(scoreMatch(guitarist, { ...stranger, cityId: "elazig" }).percent, 45);
  assert.equal(scoreMatch(guitarist, { ...stranger, cityId: "malatya" }).percent, 38);
});

test("the score is symmetric and stays between 0 and 100", () => {
  for (const a of people) {
    for (const b of people) {
      const { percent } = scoreMatch(a, b);
      assert.equal(percent, scoreMatch(b, a).percent);
      assert.ok(percent >= 0 && percent <= 100);
    }
  }
});

test("rankMatches puts the best match first", () => {
  const percents = rankMatches(guitarist, people).map(({ result }) => result.percent);
  assert.deepEqual(percents, percents.toSorted((a, b) => b - a));
  assert.equal(rankMatches(guitarist, people)[0].person.id, "arda");
});
