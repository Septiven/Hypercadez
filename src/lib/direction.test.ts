import assert from "node:assert/strict";
import { test } from "node:test";

import { directionFromKey, directionFromSwipe } from "./direction.ts";

test("arrow keys and WASD map to directions, in either case", () => {
  assert.equal(directionFromKey("ArrowUp"), "up");
  assert.equal(directionFromKey("a"), "left");
  assert.equal(directionFromKey("D"), "right");
  assert.equal(directionFromKey("Enter"), undefined);
});

test("a swipe follows its longer axis and ignores small movements", () => {
  assert.equal(directionFromSwipe(40, 10), "right");
  assert.equal(directionFromSwipe(-40, 10), "left");
  assert.equal(directionFromSwipe(5, 40), "down");
  assert.equal(directionFromSwipe(5, -40), "up");
  assert.equal(directionFromSwipe(10, 10), undefined);
});
