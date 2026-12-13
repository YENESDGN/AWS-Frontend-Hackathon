import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyLibrary, isLibrary, toggleFollowedArtist, toggleSavedSong } from "./library";
import { completeDraft, demoProfile, isMusicProfile } from "./profile";

test("completeDraft names every unanswered question", () => {
  assert.deepEqual(completeDraft({}), { kind: "incomplete", missing: ["role", "genres", "cityId", "goals"] });
  assert.deepEqual(completeDraft({ ...demoProfile, instruments: [] }), {
    kind: "incomplete",
    missing: ["instruments"],
  });
});

test("listeners do not need an instrument and never keep one", () => {
  const result = completeDraft({ ...demoProfile, role: "listener" });
  assert.equal(result.kind, "complete");
  assert.deepEqual(result.kind === "complete" && result.profile.instruments, []);
});

test("stored profiles are validated", () => {
  assert.ok(isMusicProfile(demoProfile));
  assert.ok(isMusicProfile(JSON.parse(JSON.stringify(demoProfile))));
  assert.ok(!isMusicProfile({ ...demoProfile, genres: ["polka"] }));
  assert.ok(!isMusicProfile(null));
});

test("library toggles songs and artists independently", () => {
  const library = toggleFollowedArtist("x")(toggleSavedSong("s")(emptyLibrary));
  assert.deepEqual(library, { savedSongIds: ["s"], followedArtistIds: ["x"] });
  assert.deepEqual(toggleSavedSong("s")(library).savedSongIds, []);
  assert.ok(isLibrary(library));
});
