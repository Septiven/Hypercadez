import assert from "node:assert/strict";
import { test } from "node:test";

import { cleanName, isBetterScore, NAME_MAX_LENGTH, parseBestScores } from "./player.ts";

test("names are trimmed, collapsed and capped", () => {
  assert.equal(cleanName("  Ada   Lovelace "), "Ada Lovelace");
  assert.equal(cleanName("   "), "");
  assert.equal(cleanName("x".repeat(50)).length, NAME_MAX_LENGTH);
});

test("missing or corrupt scores are ignored", () => {
  assert.deepEqual(parseBestScores(null), {});
  assert.deepEqual(parseBestScores("{not json"), {});
  assert.deepEqual(parseBestScores("null"), {});
  assert.deepEqual(parseBestScores("[1,2]"), {});
  assert.deepEqual(parseBestScores('{"snake":12,"2048":"lots","memory":-3}'), { snake: 12 });
});

test("a better score depends on the game's order", () => {
  assert.equal(isBetterScore(5, undefined, "highest"), true);
  assert.equal(isBetterScore(0, undefined, "highest"), false);
  assert.equal(isBetterScore(6, 5, "highest"), true);
  assert.equal(isBetterScore(5, 5, "highest"), false);
  assert.equal(isBetterScore(9, 10, "lowest"), true);
  assert.equal(isBetterScore(11, 10, "lowest"), false);
});
