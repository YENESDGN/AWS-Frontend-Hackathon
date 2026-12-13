import assert from "node:assert/strict";
import { test } from "node:test";
import { formatTime, idle, reducePlayback, type Track } from "./playback";

const track: Track = { id: "a", title: "A", subtitle: "B", src: "/a.mp3" };
const loaded = reducePlayback(idle, { type: "load", track });

test("loading a track resets the clock", () => {
  const playing = reducePlayback(loaded, { type: "progress", time: 5, duration: 20 });
  assert.deepEqual(reducePlayback(playing, { type: "load", track }), loaded);
});

test("an error stays until another track is loaded", () => {
  const broken = reducePlayback(loaded, { type: "failed" });
  assert.equal(reducePlayback(broken, { type: "paused" }).status, "error");
  assert.equal(reducePlayback(broken, { type: "load", track }).status, "loading");
});

test("events without a track are ignored and closing clears everything", () => {
  assert.equal(reducePlayback(idle, { type: "playing" }), idle);
  assert.equal(reducePlayback(loaded, { type: "closed" }), idle);
});

test("an unknown duration counts as zero and time is shown as minutes", () => {
  assert.equal(reducePlayback(loaded, { type: "progress", time: 1, duration: Number.NaN }).duration, 0);
  assert.equal(formatTime(75.4), "1:15");
  assert.equal(formatTime(0), "0:00");
});
