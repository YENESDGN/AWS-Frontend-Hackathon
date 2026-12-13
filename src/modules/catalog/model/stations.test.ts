import assert from "node:assert/strict";
import { test } from "node:test";
import { frequencyOf, LAST_STATION, noiseAt, STATIONS } from "./stations";

test("the dial runs from 88 to 108 with every genre around the middle", () => {
  assert.equal(frequencyOf(0), "88.0");
  assert.equal(frequencyOf(LAST_STATION), "108.0");
  assert.equal(STATIONS[LAST_STATION / 2].id, undefined);
});

test("noise is silent on a station and loudest halfway", () => {
  assert.equal(noiseAt(3), 0);
  assert.equal(noiseAt(3.5), 1);
});
