import assert from "node:assert/strict";
import { test } from "node:test";

import { createBoard, keepPlaying, moveTiles, type BoardState } from "./logic.ts";

/** A roll that puts the new tile, a 2, in the last free cell. */
const LAST_CELL = 0.9999;

function boardFrom(rows: number[][]): BoardState {
  const tiles = rows.flatMap((values, row) =>
    values.flatMap((value, column) =>
      value ? [{ id: row * 4 + column + 1, value, row, column }] : [],
    ),
  );
  return { tiles, nextId: 100, score: 0, hasWon: false, status: "playing" };
}

function rowsOf(state: BoardState): number[][] {
  const rows = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
  for (const { row, column, value } of state.tiles) rows[row][column] = value;
  return rows;
}

const EMPTY = [0, 0, 0, 0];

test("a new board has two tiles in different cells", () => {
  for (const roll of [0, 0.5, LAST_CELL]) {
    const { tiles } = createBoard(() => roll);
    assert.equal(tiles.length, 2);
    assert.notDeepEqual([tiles[0].row, tiles[0].column], [tiles[1].row, tiles[1].column]);
  }
});

test("each tile merges at most once per move", () => {
  const after = moveTiles(boardFrom([[2, 2, 2, 2], [4, 2, 2, 0], EMPTY, EMPTY]), "left", LAST_CELL);
  assert.deepEqual(rowsOf(after).slice(0, 2), [
    [4, 4, 0, 0],
    [4, 4, 0, 0],
  ]);
  assert.equal(after.score, 12);
});

test("three in a row merge the pair nearest the wall they move toward", () => {
  const board = boardFrom([[2, 2, 2, 0], EMPTY, EMPTY, EMPTY]);
  assert.deepEqual(rowsOf(moveTiles(board, "left", LAST_CELL))[0], [4, 2, 0, 0]);
  assert.deepEqual(rowsOf(moveTiles(board, "right", LAST_CELL))[0], [0, 0, 2, 4]);
});

test("tiles move up and down columns", () => {
  const board = boardFrom([[2, 0, 0, 0], EMPTY, [2, 0, 0, 0], [8, 0, 0, 0]]);
  const column = (state: BoardState) => rowsOf(state).map((row) => row[0]);
  assert.deepEqual(column(moveTiles(board, "up", LAST_CELL)), [4, 8, 0, 0]);
  assert.deepEqual(column(moveTiles(board, "down", LAST_CELL)), [0, 0, 4, 8]);
});

test("a move that changes nothing adds no tile", () => {
  const board = boardFrom([[2, 4, 0, 0], EMPTY, EMPTY, EMPTY]);
  assert.equal(moveTiles(board, "left", 0), board);
});

test("a moved tile keeps its id and a valid move adds one tile", () => {
  const board = boardFrom([[0, 0, 0, 2], EMPTY, EMPTY, EMPTY]);
  const after = moveTiles(board, "left", LAST_CELL);
  assert.equal(after.tiles.length, 2);
  assert.equal(after.tiles.find((tile) => tile.column === 0)?.id, board.tiles[0].id);
});

test("reaching 2048 wins once, then play can continue", () => {
  const won = moveTiles(boardFrom([[1024, 1024, 0, 0], EMPTY, EMPTY, EMPTY]), "left", LAST_CELL);
  assert.equal(won.status, "won");
  assert.equal(moveTiles(won, "right", 0), won);
  assert.equal(moveTiles(keepPlaying(won), "right", 0).status, "playing");
});

test("the game ends when the board is full and nothing merges", () => {
  const board = boardFrom([
    [0, 8, 16, 32],
    [16, 32, 64, 128],
    [8, 16, 32, 64],
    [16, 32, 64, 128],
  ]);
  // Moving left opens a cell at the end of the first row, where the new 2 lands.
  assert.equal(moveTiles(board, "left", LAST_CELL).status, "over");
});
