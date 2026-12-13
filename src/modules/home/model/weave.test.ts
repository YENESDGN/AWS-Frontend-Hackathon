import assert from "node:assert/strict";
import { test } from "node:test";
import { weave } from "./weave";

test("a guest follows every second item until the guests run out", () => {
  assert.deepEqual(weave([1, 2, 3, 4, 5, 6, 7], ["a", "b"], 2), [1, 2, "a", 3, 4, "b", 5, 6, 7]);
});

test("without guests the lead stays as it is", () => {
  assert.deepEqual(weave([1, 2], [], 1), [1, 2]);
});
