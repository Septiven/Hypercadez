import assert from "node:assert/strict";
import { test } from "node:test";

import {
  COLUMNS,
  countFlags,
  countMinesAround,
  createMinefield,
  MINE_COUNT,
  openCell,
  toggleFlag,
  type MinefieldState,
} from "./logic.ts";

const never = () => assert.fail("The mines should already be laid");

/** A started game with mines only where given. */
function fieldWith(mines: number[]): MinefieldState {
  const state = createMinefield();
  const cells = state.cells.map((cell, position) => ({
    ...cell,
    isMine: mines.includes(position),
  }));
  return { ...state, cells, hasStarted: true };
}

test("the first opened cell is clear, with every mine laid elsewhere", () => {
  for (const position of [0, 40, 80]) {
    const state = openCell(createMinefield(), position, Math.random);
    assert.equal(state.cells.filter((cell) => cell.isMine).length, MINE_COUNT);
    assert.equal(countMinesAround(state.cells, position), 0);
    assert.ok(state.cells[position].isOpen);
    assert.equal(state.seconds, 1);
    assert.ok(state.cells.every((cell) => !(cell.isMine && cell.isOpen)));
  }
});

test("mines are counted around a cell without wrapping across edges", () => {
  const { cells } = fieldWith([1, COLUMNS, COLUMNS - 1]);
  assert.equal(countMinesAround(cells, 0), 2);
  assert.equal(countMinesAround(cells, COLUMNS * 2 - 1), 1);
  assert.equal(countMinesAround(cells, 80), 0);
});

test("opening a numbered cell opens only that cell", () => {
  const state = openCell(fieldWith([0, 80]), 1, never);
  assert.equal(state.cells.filter((cell) => cell.isOpen).length, 1);
  assert.equal(state.status, "playing");
});

test("opening empty space spreads, and clearing the field wins", () => {
  const state = openCell(fieldWith([0]), 80, never);
  assert.equal(state.cells.filter((cell) => cell.isOpen).length, COLUMNS ** 2 - 1);
  assert.equal(state.status, "won");
});

test("opening a mine ends the game", () => {
  const state = openCell(fieldWith([0]), 0, never);
  assert.equal(state.status, "over");
  assert.equal(openCell(state, 5, never), state);
});

test("a flagged cell cannot be opened until the flag is removed", () => {
  const flagged = toggleFlag(fieldWith([0]), 0);
  assert.equal(countFlags(flagged), 1);
  assert.equal(openCell(flagged, 0, never), flagged);
  assert.equal(countFlags(toggleFlag(flagged, 0)), 0);
});

test("open cells cannot be flagged", () => {
  const state = openCell(fieldWith([0, 80]), 1, never);
  assert.equal(toggleFlag(state, 1), state);
});
