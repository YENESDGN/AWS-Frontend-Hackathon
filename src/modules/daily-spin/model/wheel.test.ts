import assert from "node:assert/strict";
import { test } from "node:test";
import { GENRES } from "@/shared/music/vocabulary";
import { SLICE, turnTo } from "./wheel";

const [first, second] = GENRES;
const last = GENRES[GENRES.length - 1];

test("the wheel takes the shorter way to a genre", () => {
  assert.equal(turnTo(0, second.id), -SLICE);
  assert.equal(turnTo(0, last.id), SLICE);
});

test("full turns still end on the genre", () => {
  const end = turnTo(-SLICE, first.id, 4);
  assert.equal(end, -4 * 360);
  assert.equal(turnTo(end, first.id), end);
});
