import assert from "node:assert/strict";
import { test } from "node:test";

import { createMemory, flipCard, hideMismatch, SYMBOLS, type MemoryState } from "./logic.ts";

/** An unshuffled game: each symbol's pair is SYMBOLS.length cards further on. */
const PAIR_OFFSET = SYMBOLS.length;
const ordered = (): MemoryState => createMemory(() => 0.9999);

test("a deck holds every symbol exactly twice", () => {
  const { cards } = createMemory(Math.random);
  assert.equal(cards.length, SYMBOLS.length * 2);
  for (const symbol of SYMBOLS) {
    assert.equal(cards.filter((card) => card.symbol === symbol).length, 2);
  }
});

test("the deck order follows the random source", () => {
  assert.notDeepEqual(createMemory(() => 0).cards, ordered().cards);
});

test("a matching pair stays up and counts as one move", () => {
  const state = flipCard(flipCard(ordered(), 0), PAIR_OFFSET);
  assert.equal(state.moves, 1);
  assert.deepEqual(state.faceUp, []);
  assert.ok(state.cards[0].isMatched && state.cards[PAIR_OFFSET].isMatched);
});

test("a mismatch shows both cards until hidden", () => {
  const state = flipCard(flipCard(ordered(), 0), 1);
  assert.equal(state.moves, 1);
  assert.deepEqual(state.faceUp, [0, 1]);
  assert.deepEqual(hideMismatch(state).faceUp, []);
});

test("a third card replaces a mismatched pair", () => {
  const state = flipCard(flipCard(flipCard(ordered(), 0), 1), 2);
  assert.deepEqual(state.faceUp, [2]);
  assert.equal(state.moves, 1);
});

test("face-up and matched cards cannot be flipped again", () => {
  const one = flipCard(ordered(), 0);
  assert.equal(flipCard(one, 0), one);
  assert.equal(hideMismatch(one), one);
  const matched = flipCard(one, PAIR_OFFSET);
  assert.equal(flipCard(matched, 0), matched);
});

test("matching every pair wins", () => {
  let state = ordered();
  for (let position = 0; position < PAIR_OFFSET; position++) {
    assert.equal(state.status, "playing");
    state = flipCard(flipCard(state, position), position + PAIR_OFFSET);
  }
  assert.equal(state.status, "won");
  assert.equal(state.moves, SYMBOLS.length);
});
