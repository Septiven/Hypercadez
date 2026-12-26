import assert from "node:assert/strict";
import { test } from "node:test";

import {
  advance,
  BALL_RADIUS,
  BRICK,
  createBreaker,
  FIELD_SIZE,
  movePaddle,
  PADDLE,
  type BreakerState,
} from "./logic.ts";

const FRAME = 1 / 60;

/** A game with the ball already in flight. */
function inFlight(ball: Partial<BreakerState["ball"]>, changes: Partial<BreakerState> = {}) {
  const state = createBreaker();
  const flying = { x: 50, y: 60, velocityX: 0, velocityY: 0, ...ball };
  return { ...state, serveIn: 0, ball: flying, ...changes };
}

test("the ball waits on the paddle, follows it, then launches upward", () => {
  let state = movePaddle(createBreaker(), 30);
  assert.equal(state.ball.x, 30);
  for (let frame = 0; frame < 70; frame++) state = advance(state, 0, FRAME);
  assert.ok(state.ball.velocityY < 0);
});

test("the paddle steers and stays inside the field", () => {
  const start = createBreaker();
  assert.ok(advance(start, -1, FRAME).paddleX < start.paddleX);
  assert.equal(movePaddle(start, -50).paddleX, PADDLE.width / 2);
  assert.equal(movePaddle(start, 500).paddleX, FIELD_SIZE - PADDLE.width / 2);
});

test("the ball bounces off the side walls", () => {
  assert.ok(advance(inFlight({ x: BALL_RADIUS, velocityX: -50 }), 0, FRAME).ball.velocityX > 0);
  const right = inFlight({ x: FIELD_SIZE - BALL_RADIUS, velocityX: 50 });
  assert.ok(advance(right, 0, FRAME).ball.velocityX < 0);
});

test("where the ball meets the paddle sets its direction", () => {
  const drop = (x: number) =>
    advance(inFlight({ x, y: PADDLE.y - BALL_RADIUS, velocityY: 50 }), 0, FRAME).ball;
  assert.ok(drop(45).velocityX < 0 && drop(45).velocityY < 0);
  assert.ok(drop(55).velocityX > 0 && drop(55).velocityY < 0);
});

test("hitting a brick removes it, scores a point and turns the ball back", () => {
  const underBricks = BRICK.top + 5 * BRICK.height + BALL_RADIUS;
  const after = advance(inFlight({ x: 44, y: underBricks, velocityY: -50 }), 0, FRAME);
  assert.equal(after.score, 1);
  assert.equal(after.bricks.length, createBreaker().bricks.length - 1);
  assert.ok(after.ball.velocityY > 0);
});

test("clearing the last brick starts a new level", () => {
  const ball = { x: 6, y: BRICK.top + BRICK.height + BALL_RADIUS, velocityY: -50 };
  const after = advance(inFlight(ball, { bricks: [{ row: 0, column: 0 }] }), 0, FRAME);
  assert.equal(after.level, 2);
  assert.equal(after.bricks.length, createBreaker().bricks.length);
  assert.ok(after.serveIn > 0);
});

test("missing the ball costs a life, and the last life ends the game", () => {
  const ball = { x: 5, y: FIELD_SIZE + BALL_RADIUS, velocityY: 50 };
  const missed = advance(inFlight(ball), 0, FRAME);
  assert.equal(missed.lives, 2);
  assert.ok(missed.serveIn > 0);
  assert.equal(advance(inFlight(ball, { lives: 1 }), 0, FRAME).status, "over");
});

test("a player who follows the ball clears a level without missing", () => {
  let state = createBreaker();
  for (let frame = 0; frame < 60 * 300 && state.level === 1; frame++) {
    // Off-center hits vary the angle, as a real player's would.
    state = movePaddle(state, state.ball.x + Math.sin(frame) * 8);
    state = advance(state, 0, FRAME);
  }
  assert.equal(state.level, 2);
  assert.equal(state.lives, 3);
});
