import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { artists, songs } from "./sample-data";
import { toTrack } from "./to-track";

test("a song without audio has no track", () => {
  assert.equal(toTrack({ ...songs[0], audioSrc: null }, artists[0]), null);
});

test("every audio file named by a song exists in public/", () => {
  for (const { id, audioSrc } of songs) {
    assert.ok(audioSrc === null || existsSync(`public${audioSrc}`), id);
  }
});
