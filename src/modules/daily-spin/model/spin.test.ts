import assert from "node:assert/strict";
import { test } from "node:test";
import type { Artist, Song } from "@/modules/catalog";
import { GENRES } from "@/shared/music/vocabulary";
import { addDays, toDayKey } from "./day";
import {
  candidatePool,
  findDiscovery,
  initialSpinState,
  isSpinState,
  keepKnownSongs,
  pickDailySong,
  pickWeighted,
  recordDiscovery,
  skipToNextDay,
  spinWeight,
} from "./spin";

const song = (id: string, genre: Song["genre"]): Song => ({
  id,
  genre,
  title: id,
  artistId: id,
  releasedOn: "2026-01-01",
  audioSrc: null,
});
const songs = [song("a", "rock"), song("b", "jazz"), song("c", "rap")];
const artist = (isIndependent: boolean, monthlyListeners: number): Artist => ({
  id: "a",
  name: "a",
  kind: "solo",
  genre: "rock",
  cityId: "ankara",
  bio: "",
  isIndependent,
  monthlyListeners,
});
const idsOf = (items: readonly Song[]) => items.map(({ id }) => id);

test("day keys use the local calendar and cross month, year and leap day borders", () => {
  assert.equal(toDayKey(new Date(2026, 0, 5, 23, 59)), "2026-01-05");
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addDays("2028-02-28", 1), "2028-02-29");
  assert.equal(addDays("2026-12-13", 0), "2026-12-13");
});

test("the pool excludes preferred genres and songs already discovered", () => {
  const discoveries = [{ songId: "b", day: "2026-12-12" }];
  assert.deepEqual(idsOf(candidatePool({ songs, preferredGenres: ["rock"], discoveries: [] })), ["b", "c"]);
  assert.deepEqual(idsOf(candidatePool({ songs, preferredGenres: ["rock"], discoveries })), ["c"]);
});

test("songs repeat only after the whole pool was heard", () => {
  const discoveries = ["b", "c"].map((songId) => ({ songId, day: "2026-12-12" }));
  assert.deepEqual(idsOf(candidatePool({ songs, preferredGenres: ["rock"], discoveries })), ["b", "c"]);
});

test("a picked genre wins over the comfort zone, and its songs also run out before repeating", () => {
  const input = { songs, preferredGenres: ["rock" as const], genre: "rock" as const };
  const rock = songs.filter(({ genre }) => genre === "rock");
  assert.deepEqual(candidatePool({ ...input, discoveries: [] }), rock);
  const heard = rock.map(({ id }) => ({ songId: id, day: "2026-12-12" }));
  assert.deepEqual(candidatePool({ ...input, discoveries: heard }), rock);
});

test("loving every genre leaves an empty pool instead of an error", () => {
  const input = { songs, preferredGenres: GENRES.map(({ id }) => id), discoveries: [] };
  assert.deepEqual(candidatePool(input), []);
  assert.equal(pickDailySong({ ...input, artists: [], roll: 0.5 }), undefined);
});

test("pickWeighted follows the weights over the full roll range", () => {
  const weights = { x: 3, y: 1 };
  const pick = (roll: number) => pickWeighted(["x", "y"] as const, (key) => weights[key], roll);
  assert.deepEqual([0, 0.74, 0.75, 0.999999].map(pick), ["x", "x", "y", "y"]);
});

test("independent, lesser-known artists weigh the most", () => {
  assert.equal(spinWeight(artist(true, 400)), 6);
  assert.equal(spinWeight(artist(true, 90_000)), 3);
  assert.equal(spinWeight(artist(false, 90_000)), 1);
});

test("only one discovery is stored per day until the demo day moves on", () => {
  const first = recordDiscovery({ songId: "b", day: "2026-12-13" })(initialSpinState);
  const second = recordDiscovery({ songId: "c", day: "2026-12-13" })(first);
  assert.equal(second, first);
  const tomorrow = addDays("2026-12-13", skipToNextDay(first).demoDayOffset);
  assert.equal(findDiscovery(first, tomorrow), undefined);
});

test("stored state is validated and cleaned of unknown songs", () => {
  const state = { demoDayOffset: 0, discoveries: [{ songId: "gone", day: "2026-12-13" }] };
  assert.ok(isSpinState(state));
  assert.ok(!isSpinState({ discoveries: [] }));
  assert.deepEqual(keepKnownSongs(state, songs).discoveries, []);
});
