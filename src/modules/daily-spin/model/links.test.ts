import assert from "node:assert/strict";
import { test } from "node:test";
import { streamingLinks } from "./links";

test("both services search for the artist and the song, safely encoded", () => {
  const [spotify, youtube] = streamingLinks("Boş Peron & Co", "Gece/Üçlüsü");
  const query = encodeURIComponent("Gece/Üçlüsü Boş Peron & Co");
  assert.equal(spotify.href, `https://open.spotify.com/search/${query}`);
  assert.equal(youtube.href, `https://music.youtube.com/search?q=${query}`);
});
