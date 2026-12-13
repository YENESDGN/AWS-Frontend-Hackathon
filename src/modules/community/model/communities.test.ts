import assert from "node:assert/strict";
import { test } from "node:test";
import { GENRES } from "@/shared/music/vocabulary";
import { communities, filterCommunities, memberCount } from "./communities";

test("every genre has a community", () => {
  for (const { id } of GENRES) assert.equal(filterCommunities(communities, { genre: id }, []).length, 1, id);
});

test("genre and joined filters combine", () => {
  assert.deepEqual(filterCommunities(communities, { onlyJoined: true }, []), []);
  const joined = ["gece-caz", "garaj-rock"];
  const found = filterCommunities(communities, { onlyJoined: true, genre: "rock" }, joined);
  assert.deepEqual(found.map(({ id }) => id), ["garaj-rock"]);
});

test("joining counts the visitor once", () => {
  const [first] = communities;
  assert.equal(memberCount(first, []), first.members);
  assert.equal(memberCount(first, [first.id]), first.members + 1);
});
