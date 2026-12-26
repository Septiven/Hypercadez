/** The field is a square, measured in units from the top left. */
export const FIELD_SIZE = 100;
export const BALL_RADIUS = 1.8;
export const PADDLE = { width: 20, height: 3, y: 92 };
export const BRICK = { width: 12.5, height: 5, top: 12 };

const BRICK_ROWS = 5;
const BRICK_COLUMNS = FIELD_SIZE / BRICK.width;
const LIVES = 3;

const PADDLE_SPEED = 110;
const START_SPEED = 75;
const SPEED_PER_LEVEL = 8;
const TOP_SPEED = 120;

const SERVE_SECONDS = 1;
const SERVE_ANGLE = Math.PI / 9;
/** Steepest bounce off the paddle's edge, which stops the ball from ever flying sideways. */
const MAX_BOUNCE_ANGLE = Math.PI / 3;

/** Movement is split into steps this small so the ball cannot skip through a brick. */
const STEP_SECONDS = 1 / 120;
/** After a stall, such as a slow frame, the game slows down instead of jumping ahead. */
const LONGEST_FRAME_SECONDS = 1 / 20;

interface Brick {
  row: number;
  column: number;
}

export interface BreakerState {
  /** The paddle's center. */
  paddleX: number;
  ball: { x: number; y: number; velocityX: number; velocityY: number };
  bricks: Brick[];
  /** Time left before the ball leaves the paddle. */
  serveIn: number;
  level: number;
  lives: number;
  score: number;
  status: "playing" | "over";
}

function layBricks(): Brick[] {
  return Array.from({ length: BRICK_ROWS * BRICK_COLUMNS }, (_, index) => ({
    row: Math.floor(index / BRICK_COLUMNS),
    column: index % BRICK_COLUMNS,
  }));
}

function restBall(paddleX: number): BreakerState["ball"] {
  return { x: paddleX, y: PADDLE.y - BALL_RADIUS, velocityX: 0, velocityY: 0 };
}

/** Points the ball upward. An angle of zero is straight up and positive angles lean right. */
function launch(ball: BreakerState["ball"], angle: number, level: number): BreakerState["ball"] {
  const speed = Math.min(TOP_SPEED, START_SPEED + (level - 1) * SPEED_PER_LEVEL);
  return { ...ball, velocityX: Math.sin(angle) * speed, velocityY: -Math.cos(angle) * speed };
}

export function createBreaker(): BreakerState {
  const paddleX = FIELD_SIZE / 2;
  return {
    paddleX,
    ball: restBall(paddleX),
    bricks: layBricks(),
    serveIn: SERVE_SECONDS,
    level: 1,
    lives: LIVES,
    score: 0,
    status: "playing",
  };
}

export function movePaddle(state: BreakerState, x: number): BreakerState {
  const half = PADDLE.width / 2;
  const paddleX = Math.min(FIELD_SIZE - half, Math.max(half, x));
  const ball = state.serveIn > 0 ? restBall(paddleX) : state.ball;
  return { ...state, paddleX, ball };
}

/** How far the ball overlaps a brick on each axis, or null if they do not touch. */
function overlapWith(brick: Brick, x: number, y: number) {
  const centerX = (brick.column + 0.5) * BRICK.width;
  const centerY = BRICK.top + (brick.row + 0.5) * BRICK.height;
  const overlapX = BRICK.width / 2 + BALL_RADIUS - Math.abs(x - centerX);
  const overlapY = BRICK.height / 2 + BALL_RADIUS - Math.abs(y - centerY);
  if (overlapX <= 0 || overlapY <= 0) return null;
  return { overlapX, overlapY, awayX: Math.sign(x - centerX), awayY: Math.sign(y - centerY) };
}

function loseBall(state: BreakerState): BreakerState {
  const lives = state.lives - 1;
  if (lives === 0) return { ...state, lives, status: "over" };
  return { ...state, lives, serveIn: SERVE_SECONDS, ball: restBall(state.paddleX) };
}

function hitBrick(state: BreakerState): BreakerState {
  for (const brick of state.bricks) {
    const hit = overlapWith(brick, state.ball.x, state.ball.y);
    if (!hit) continue;

    const ball = { ...state.ball };
    // The shallower overlap is the side the ball came in from.
    if (hit.overlapX < hit.overlapY) ball.velocityX = Math.abs(ball.velocityX) * hit.awayX;
    else ball.velocityY = Math.abs(ball.velocityY) * hit.awayY;

    const bricks = state.bricks.filter((other) => other !== brick);
    const score = state.score + 1;
    if (bricks.length > 0) return { ...state, ball, bricks, score };
    return {
      ...state,
      score,
      bricks: layBricks(),
      level: state.level + 1,
      serveIn: SERVE_SECONDS,
      ball: restBall(state.paddleX),
    };
  }
  return state;
}

function step(state: BreakerState, seconds: number): BreakerState {
  if (state.serveIn > 0) {
    const serveIn = Math.max(0, state.serveIn - seconds);
    if (serveIn > 0) return { ...state, serveIn };
    const angle = state.paddleX > FIELD_SIZE / 2 ? -SERVE_ANGLE : SERVE_ANGLE;
    return { ...state, serveIn, ball: launch(state.ball, angle, state.level) };
  }

  let ball = { ...state.ball };
  ball.x += ball.velocityX * seconds;
  ball.y += ball.velocityY * seconds;

  if (ball.x < BALL_RADIUS) ball.velocityX = Math.abs(ball.velocityX);
  if (ball.x > FIELD_SIZE - BALL_RADIUS) ball.velocityX = -Math.abs(ball.velocityX);
  if (ball.y < BALL_RADIUS) ball.velocityY = Math.abs(ball.velocityY);
  if (ball.y > FIELD_SIZE + BALL_RADIUS) return loseBall(state);

  const reach = PADDLE.width / 2 + BALL_RADIUS;
  const offset = (ball.x - state.paddleX) / reach;
  const isAtPaddle = ball.y + BALL_RADIUS >= PADDLE.y && ball.y <= PADDLE.y + PADDLE.height;
  if (ball.velocityY > 0 && isAtPaddle && Math.abs(offset) <= 1) {
    ball = launch(ball, offset * MAX_BOUNCE_ANGLE, state.level);
  }

  return hitBrick({ ...state, ball });
}

/** Moves the game on by one frame. `steer` is -1 for left, 1 for right and 0 for neither. */
export function advance(state: BreakerState, steer: -1 | 0 | 1, seconds: number): BreakerState {
  const frame = Math.min(seconds, LONGEST_FRAME_SECONDS);
  const steps = Math.ceil(frame / STEP_SECONDS);
  let next = steer === 0 ? state : movePaddle(state, state.paddleX + steer * PADDLE_SPEED * frame);
  for (let count = 0; count < steps && next.status === "playing"; count++) {
    next = step(next, frame / steps);
  }
  return next;
}
