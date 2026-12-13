import assert from "node:assert/strict";
import { test } from "node:test";
import { buildFeed, shuffle, type FeedFilter, type FeedOrder } from "./feed";
import { artists, songs } from "./sample-data";

const feed = (filter: FeedFilter = {}, order: FeedOrder = "mixed", seed = 1) =>
  buildFeed({ artists, songs, filter, order, seed });

test("the mixed feed holds every profile and song exactly once", () => {
  const ids = feed().map(({ id }) => id);
  assert.equal(ids.length, artists.length + songs.length);
  assert.equal(new Set(ids).size, ids.length);
});

test("one seed gives one order, another seed another", () => {
  assert.deepEqual(feed({}, "mixed", 7), feed({}, "mixed", 7));
  assert.notDeepEqual(feed({}, "mixed", 7), feed({}, "mixed", 8));
});

test("filtering keeps the relative order of what stays", () => {
  const all = feed().map(({ id }) => id);
  const jazz = feed({ genre: "jazz" }).map(({ id }) => id);
  assert.deepEqual(jazz, all.filter((id) => jazz.includes(id)));
});

test("search ignores Turkish letters and finds song titles", () => {
  assert.ok(feed({ query: "kopru" }).some(({ id }) => id === "song:kopru-alti"));
  assert.ok(feed({ query: "sifir" }).some(({ id }) => id === "artist:sifir-kelvin"));
});

test("radar lists independent artists and releases lists songs newest first", () => {
  assert.ok(feed({}, "radar").every((item) => item.kind === "artist" && item.artist.isIndependent));
  const dates = feed({}, "releases").flatMap((item) => (item.kind === "song" ? [item.song.releasedOn] : []));
  assert.deepEqual(dates, dates.toSorted().toReversed());
  assert.equal(dates.length, songs.length);
});

test("shuffle does not change its input", () => {
  const input = [{ id: "a" }, { id: "b" }];
  shuffle(input, 3);
  assert.deepEqual(input, [{ id: "a" }, { id: "b" }]);
});
