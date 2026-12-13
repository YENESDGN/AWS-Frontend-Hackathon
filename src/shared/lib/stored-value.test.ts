import assert from "node:assert/strict";
import { test } from "node:test";
import { isArrayOf, isString, toggle } from "./collections";
import { parseStored, type StoredValue } from "./stored-value";

const IDS: StoredValue<readonly string[]> = { key: "ids", initial: [], isValid: isArrayOf(isString) };

test("parseStored keeps valid data and falls back on missing, broken or foreign data", () => {
  assert.deepEqual(parseStored(IDS, '["a"]'), ["a"]);
  for (const raw of [null, "", "{broken", '{"a":1}', "[1,2]"]) {
    assert.deepEqual(parseStored(IDS, raw), []);
  }
});

test("toggle adds, removes and leaves the original untouched", () => {
  const original = Object.freeze(["a"]);
  assert.deepEqual(toggle("b")(original), ["a", "b"]);
  assert.deepEqual(toggle("a")(original), []);
  assert.deepEqual(original, ["a"]);
});
