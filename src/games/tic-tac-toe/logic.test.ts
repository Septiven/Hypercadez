import assert from "node:assert/strict";
import { test } from "node:test";

import { findWinningLine, playComputer, playPlayer, startRound, type RoundState } from "./logic.ts";

/** Reads a board such as "XX. .O. ...". */
function round(board: string, changes: Partial<RoundState> = {}): RoundState {
  const cells = [...board.replaceAll(" ", "")].map((mark) =>
    mark === "X" || mark === "O" ? mark : null,
  );
  return { ...startRound("easy"), cells, ...changes };
}

test("the player opens the first round on an empty board", () => {
  const state = startRound("easy");
  assert.equal(state.turn, "X");
  assert.ok(state.cells.every((mark) => mark === null));
});

test("rows, columns and diagonals win", () => {
  assert.deepEqual(findWinningLine(round("XXX ... ...").cells), [0, 1, 2]);
  assert.deepEqual(findWinningLine(round(".O. .O. .O.").cells), [1, 4, 7]);
  assert.deepEqual(findWinningLine(round("..X .X. X..").cells), [2, 4, 6]);
  assert.equal(findWinningLine(round("XX. ... ...").cells), undefined);
});

test("the player cannot take a used cell or play out of turn", () => {
  const taken = round("O.. ... ...");
  assert.equal(playPlayer(taken, 0), taken);
  const waiting = round("... ... ...", { turn: "O" });
  assert.equal(playPlayer(waiting, 0), waiting);
});

test("winning adds to the streak and the next round keeps it", () => {
  const won = playPlayer(round("XX. OO. ...", { streak: 2 }), 2);
  assert.equal(won.status, "won");
  assert.equal(won.streak, 3);
  const next = startRound("easy", won);
  assert.equal(next.streak, 3);
  assert.equal(next.opener, "O");
});

test("a draw keeps the streak", () => {
  const drawn = playPlayer(round("XOX XOO OX.", { streak: 1 }), 8);
  assert.equal(drawn.status, "draw");
  assert.equal(startRound("easy", drawn).streak, 1);
});

test("a loss, or leaving mid-round, ends the streak", () => {
  const lost = playComputer(round("OO. XX. X..", { turn: "O", streak: 4 }), 0);
  assert.equal(lost.status, "over");
  assert.equal(lost.streak, 4);
  assert.equal(startRound("easy", lost).streak, 0);
  assert.equal(startRound("easy", round("X.. ... ...", { streak: 4 })).streak, 0);
});

test("the easy computer wins before it blocks, and blocks before it guesses", () => {
  assert.equal(playComputer(round("OO. XX. ...", { turn: "O" }), 0.99).cells[2], "O");
  assert.equal(playComputer(round("O.. XX. ...", { turn: "O" }), 0.99).cells[5], "O");
  assert.equal(playComputer(round("X.. ... ...", { turn: "O" }), 0.99).cells[8], "O");
});

test("the unbeatable computer never loses, whatever the player does", () => {
  const roundsToTry = [
    startRound("unbeatable"),
    { ...startRound("unbeatable"), turn: "O" as const },
  ];
  const endings = new Set<string>();
  const seen = new Set<string>();
  while (roundsToTry.length > 0) {
    const state = roundsToTry.pop()!;
    const key = state.turn + state.cells.map((mark) => mark ?? ".").join("");
    if (seen.has(key)) continue;
    seen.add(key);
    if (state.status !== "playing") endings.add(state.status);
    else if (state.turn === "X") {
      state.cells.forEach((mark, position) => {
        if (!mark) roundsToTry.push(playPlayer(state, position));
      });
    } else {
      for (const roll of [0, 0.3, 0.6, 0.99]) roundsToTry.push(playComputer(state, roll));
    }
  }
  assert.deepEqual([...endings].sort(), ["draw", "over"]);
});

test("two people can share the device, and neither builds a streak", () => {
  const afterX = playPlayer(startRound("friend"), 0);
  assert.equal(playComputer(afterX, 0), afterX);
  assert.equal(playPlayer(afterX, 1).cells[1], "O");
  const won = playPlayer(round("OO. XX. X..", { mode: "friend", turn: "O" }), 2);
  assert.equal(won.status, "won");
  assert.equal(won.streak, 0);
});
