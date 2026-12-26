import assert from "node:assert/strict";
import { test } from "node:test";

import {
  createSnake,
  GRID_SIZE,
  stepSnake,
  tickDelay,
  turnSnake,
  type Cell,
  type SnakeState,
} from "./logic.ts";

function stateWith(changes: Partial<SnakeState>): SnakeState {
  return { ...createSnake(0), ...changes };
}

test("a new game has three parts and food on a free cell", () => {
  for (const roll of [0, 0.5, 0.999]) {
    const { snake, food, status } = createSnake(roll);
    assert.equal(snake.length, 3);
    assert.equal(status, "playing");
    assert.ok(food);
    assert.ok(!snake.some((part) => part.x === food.x && part.y === food.y));
  }
});

test("the snake moves without growing", () => {
  const before = createSnake(0);
  const after = stepSnake(before, 0);
  assert.equal(after.snake.length, 3);
  assert.deepEqual(after.snake[0], { x: before.snake[0].x + 1, y: before.snake[0].y });
});

test("eating grows the snake, scores a point and places new food", () => {
  const { snake } = createSnake(0);
  const food = { x: snake[0].x + 1, y: snake[0].y };
  const after = stepSnake(stateWith({ food }), 0);
  assert.equal(after.snake.length, 4);
  assert.equal(after.score, 1);
  assert.notDeepEqual(after.food, food);
});

test("reversing is ignored and two quick turns are both kept", () => {
  const start = createSnake(0);
  assert.equal(turnSnake(start, "left"), start);
  const turned = turnSnake(turnSnake(start, "up"), "left");
  assert.deepEqual(turned.turns, ["up", "left"]);
  assert.equal(turnSnake(turned, "down"), turned);
  assert.equal(stepSnake(stepSnake(turned, 0), 0).direction, "left");
});

test("hitting a wall ends the game", () => {
  const snake = [
    { x: GRID_SIZE - 1, y: 5 },
    { x: GRID_SIZE - 2, y: 5 },
  ];
  assert.equal(stepSnake(stateWith({ snake }), 0).status, "over");
});

test("hitting its body ends the game, but the cell its tail leaves is safe", () => {
  const square: Cell[] = [
    { x: 5, y: 5 },
    { x: 5, y: 6 },
    { x: 6, y: 6 },
    { x: 6, y: 5 },
  ];
  assert.equal(stepSnake(stateWith({ snake: square }), 0).status, "playing");
  assert.equal(stepSnake(stateWith({ snake: [...square, { x: 7, y: 5 }] }), 0).status, "over");
});

test("filling the grid wins", () => {
  const cells: Cell[] = [];
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) cells.push({ x, y });
  }
  const [food, ...snake] = cells;
  const after = stepSnake(stateWith({ snake, food, direction: "left" }), 0);
  assert.equal(after.status, "won");
  assert.equal(after.food, null);
});

test("the game speeds up to a limit", () => {
  assert.ok(tickDelay(10) < tickDelay(0));
  assert.equal(tickDelay(1000), tickDelay(2000));
});
