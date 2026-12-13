import assert from "node:assert/strict";
import { test } from "node:test";
import { GENRES } from "@/shared/music/vocabulary";
import { filterArtists, foldText, newReleases, undergroundRadar } from "./discover";
import { artists, songs } from "./sample-data";

const idsOf = (items: readonly Readonly<{ id: string }>[]) => items.map(({ id }) => id);

test("foldText ignores Turkish letters and case", () => {
  assert.equal(foldText("IŞIK"), "isik");
  assert.equal(foldText(" İSTANBUL "), "istanbul");
  assert.equal(foldText("Gürültü Çağı"), "gurultu cagi");
});

test("filterArtists combines search, genre and city", () => {
  assert.equal(filterArtists(artists, {}).length, artists.length);
  assert.deepEqual(idsOf(filterArtists(artists, { query: "pasli" })), ["pasli-anten"]);
  assert.deepEqual(idsOf(filterArtists(artists, { genre: "jazz", cityId: "ankara" })), ["gece-vardiyasi"]);
  assert.deepEqual(filterArtists(artists, { query: "yok böyle biri" }), []);
});

test("undergroundRadar lists only independent artists, least heard first", () => {
  const radar = undergroundRadar(artists, 4);
  assert.equal(radar.length, 4);
  assert.ok(radar.every((artist) => artist.isIndependent));
  assert.equal(radar[0].id, "fosfor-defteri");
});

test("newReleases is sorted by date, newest first", () => {
  assert.deepEqual(idsOf(newReleases(songs, 2)), ["kar-notasi", "yagmur-mesaisi"]);
});

test("sample data is consistent", () => {
  assert.equal(new Set(idsOf(artists)).size, artists.length);
  assert.equal(new Set(idsOf(songs)).size, songs.length);
  for (const song of songs) {
    assert.equal(artists.find(({ id }) => id === song.artistId)?.genre, song.genre, song.id);
  }
  for (const genre of GENRES) {
    assert.ok(songs.some((song) => song.genre === genre.id), genre.id);
  }
});
