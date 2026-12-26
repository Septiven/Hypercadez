import type { Direction } from "@/lib/direction";

export const BOARD_SIZE = 4;

const WINNING_VALUE = 2048;
const CHANCE_OF_FOUR = 0.1;
const DIRECTIONS: Direction[] = ["up", "down", "left", "right"];

export interface Tile {
  /** Stays the same while the tile moves, so the UI can animate it. */
  id: number;
  value: number;
  row: number;
  column: number;
}

export interface BoardState {
  tiles: Tile[];
  nextId: number;
  score: number;
  /** True once the player has reached 2048, so it is only celebrated once. */
  hasWon: boolean;
  status: "playing" | "won" | "over";
}

/** `roll` is a random number from 0 up to 1 that decides both the cell and the value. */
function addTile(state: BoardState, roll: number): BoardState {
  const taken = new Set(state.tiles.map((tile) => tile.row * BOARD_SIZE + tile.column));
  const free = Array.from({ length: BOARD_SIZE ** 2 }, (_, cell) => cell).filter(
    (cell) => !taken.has(cell),
  );
  const pick = Math.floor(roll * free.length);
  const value = roll * free.length - pick < CHANCE_OF_FOUR ? 4 : 2;
  const tile = {
    id: state.nextId,
    value,
    row: Math.floor(free[pick] / BOARD_SIZE),
    column: free[pick] % BOARD_SIZE,
  };
  return { ...state, tiles: [...state.tiles, tile], nextId: state.nextId + 1 };
}

/** Slides and merges the tiles without adding a new one. Returns null if nothing can move. */
function slide(tiles: Tile[], direction: Direction): { tiles: Tile[]; gained: number } | null {
  const lineAxis = direction === "left" || direction === "right" ? "row" : "column";
  const slideAxis = lineAxis === "row" ? "column" : "row";
  const isTowardStart = direction === "left" || direction === "up";

  const moved: Tile[] = [];
  let gained = 0;
  let hasChanged = false;

  for (let line = 0; line < BOARD_SIZE; line++) {
    const queue = tiles
      .filter((tile) => tile[lineAxis] === line)
      .sort((a, b) => (a[slideAxis] - b[slideAxis]) * (isTowardStart ? 1 : -1));

    for (let slot = 0; queue.length > 0; slot++) {
      const tile = queue.shift()!;
      const position = isTowardStart ? slot : BOARD_SIZE - 1 - slot;
      const isMerging = queue[0]?.value === tile.value;
      if (isMerging) queue.shift();

      const value = isMerging ? tile.value * 2 : tile.value;
      if (isMerging) gained += value;
      if (isMerging || tile[slideAxis] !== position) hasChanged = true;
      moved.push({ ...tile, value, [slideAxis]: position });
    }
  }

  return hasChanged ? { tiles: moved, gained } : null;
}

function canMove(tiles: Tile[]): boolean {
  return DIRECTIONS.some((direction) => slide(tiles, direction) !== null);
}

export function createBoard(random: () => number): BoardState {
  const empty: BoardState = { tiles: [], nextId: 1, score: 0, hasWon: false, status: "playing" };
  return addTile(addTile(empty, random()), random());
}

export function moveTiles(state: BoardState, direction: Direction, roll: number): BoardState {
  if (state.status !== "playing") return state;
  const result = slide(state.tiles, direction);
  if (!result) return state;

  const next = addTile({ ...state, tiles: result.tiles, score: state.score + result.gained }, roll);
  if (!state.hasWon && next.tiles.some((tile) => tile.value >= WINNING_VALUE)) {
    return { ...next, hasWon: true, status: "won" };
  }
  return { ...next, status: canMove(next.tiles) ? "playing" : "over" };
}

/** Carries on after reaching 2048. */
export function keepPlaying(state: BoardState): BoardState {
  return { ...state, status: canMove(state.tiles) ? "playing" : "over" };
}
