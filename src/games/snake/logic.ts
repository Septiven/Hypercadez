import type { Direction } from "@/lib/direction";

export const GRID_SIZE = 17;

const MAX_QUEUED_TURNS = 2;
const SLOWEST_TICK_MS = 170;
const FASTEST_TICK_MS = 75;
const TICK_MS_PER_POINT = 3;

const STEPS: Record<Direction, Cell> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

const OPPOSITES: Record<Direction, Direction> = {
  up: "down",
  down: "up",
  left: "right",
  right: "left",
};

export interface Cell {
  x: number;
  y: number;
}

export interface SnakeState {
  /** Head first. */
  snake: Cell[];
  direction: Direction;
  /** Turns waiting for the next ticks, so two quick key presses both count. */
  turns: Direction[];
  /** Null once the snake fills the grid. */
  food: Cell | null;
  score: number;
  status: "playing" | "over" | "won";
}

const isSameCell = (a: Cell, b: Cell) => a.x === b.x && a.y === b.y;

/** `roll` is a random number from 0 up to 1. Every free cell is equally likely. */
function placeFood(snake: Cell[], roll: number): Cell | null {
  const free: Cell[] = [];
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (!snake.some((part) => isSameCell(part, { x, y }))) free.push({ x, y });
    }
  }
  return free[Math.floor(roll * free.length)] ?? null;
}

export function createSnake(roll: number): SnakeState {
  const middle = Math.floor(GRID_SIZE / 2);
  const snake = [0, 1, 2].map((offset) => ({ x: middle - offset, y: middle }));
  return {
    snake,
    direction: "right",
    turns: [],
    food: placeFood(snake, roll),
    score: 0,
    status: "playing",
  };
}

export function turnSnake(state: SnakeState, direction: Direction): SnakeState {
  const previous = state.turns.at(-1) ?? state.direction;
  const isUseless = direction === previous || direction === OPPOSITES[previous];
  if (isUseless || state.turns.length >= MAX_QUEUED_TURNS) return state;
  return { ...state, turns: [...state.turns, direction] };
}

export function stepSnake(state: SnakeState, roll: number): SnakeState {
  if (state.status !== "playing") return state;

  const [direction = state.direction, ...turns] = state.turns;
  const step = STEPS[direction];
  const head = { x: state.snake[0].x + step.x, y: state.snake[0].y + step.y };
  const eats = state.food !== null && isSameCell(head, state.food);
  // The tail moves out of the way unless the snake grows on this step.
  const body = eats ? state.snake : state.snake.slice(0, -1);

  const hitsWall = head.x < 0 || head.y < 0 || head.x >= GRID_SIZE || head.y >= GRID_SIZE;
  if (hitsWall || body.some((part) => isSameCell(part, head))) {
    return { ...state, status: "over" };
  }

  const snake = [head, ...body];
  if (!eats) return { ...state, snake, direction, turns };

  const food = placeFood(snake, roll);
  return {
    snake,
    direction,
    turns,
    food,
    score: state.score + 1,
    status: food ? "playing" : "won",
  };
}

/** The snake speeds up as the score grows. */
export function tickDelay(score: number): number {
  return Math.max(FASTEST_TICK_MS, SLOWEST_TICK_MS - score * TICK_MS_PER_POINT);
}
