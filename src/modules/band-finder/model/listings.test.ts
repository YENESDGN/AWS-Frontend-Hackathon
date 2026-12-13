import assert from "node:assert/strict";
import { test } from "node:test";
import type { MusicProfile } from "@/modules/profile";
import { asProfile, filterListings, rankListings, type Scorer } from "./listings";
import { listings } from "./sample-listings";

const me: MusicProfile = {
  role: "musician",
  genres: ["rock"],
  cityId: "elazig",
  goals: ["band"],
  instruments: ["guitar"],
  seeking: ["drums"],
};

/** Stands in for the match formula: same city wins. */
const byCity: Scorer = (a, b) => ({
  percent: a.cityId === b.cityId ? 90 : 10,
  criteria: [],
  sharedGenres: [],
  sharedGoals: [],
  complementaryInstruments: [],
});

test("filters combine, and the instrument filter looks at open positions", () => {
  const found = filterListings(listings, { instrument: "guitar", genre: "rock" });
  assert.deepEqual(found.map(({ id }) => id), ["harput-sinyali", "iki-telli"]);
  assert.equal(filterListings(listings, { instrument: "guitar", cityId: "ankara" }).length, 0);
  assert.equal(filterListings(listings, {}).length, listings.length);
});

test("a band is scored as what it plays and what it seeks", () => {
  const profile = asProfile(listings[0]);
  assert.deepEqual(profile.instruments, ["vocals", "drums"]);
  assert.deepEqual(profile.seeking, ["guitar", "bass"]);
});

test("the best score comes first and names the seats this person fills", () => {
  const [first] = rankListings(listings.toReversed(), me, byCity);
  assert.equal(first.listing.id, "harput-sinyali");
  assert.deepEqual(first.fits, ["guitar"]);
});

test("without a profile nothing is scored or reordered", () => {
  const ranked = rankListings(listings, null, byCity);
  assert.deepEqual(ranked.map(({ listing }) => listing.id), listings.map(({ id }) => id));
  assert.ok(ranked.every(({ result, fits }) => result === null && fits.length === 0));
});
