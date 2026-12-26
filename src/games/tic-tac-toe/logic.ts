export type Mark = "X" | "O";
/** In a friend game, two people share the device. */
export type Mode = "easy" | "unbeatable" | "friend";

export const COLUMNS = 3;

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

/** Against the computer, the player is always X. */
export interface RoundState {
  mode: Mode;
  cells: (Mark | null)[];
  opener: Mark;
  turn: Mark;
  /** Rounds won in a row against the computer. A draw keeps the streak and a loss ends it. */
  streak: number;
  status: "playing" | "won" | "draw" | "over";
}

/** Starts a round. The two sides take turns to open, and only an unbeaten streak carries over. */
export function startRound(mode: Mode, previous: RoundState | null = null): RoundState {
  const isUnbeaten = previous?.status === "won" || previous?.status === "draw";
  const opener = isUnbeaten && previous.opener === "X" ? "O" : "X";
  return {
    mode,
    cells: Array<null>(COLUMNS ** 2).fill(null),
    opener,
    turn: opener,
    streak: isUnbeaten ? previous.streak : 0,
    status: "playing",
  };
}

export function findWinningLine(cells: RoundState["cells"]): number[] | undefined {
  return LINES.find(([a, b, c]) => cells[a] && cells[a] === cells[b] && cells[a] === cells[c]);
}

export function isComputerTurn({ mode, status, turn }: RoundState): boolean {
  return mode !== "friend" && status === "playing" && turn === "O";
}

function freeCells(cells: RoundState["cells"]): number[] {
  return cells.flatMap((mark, position) => (mark ? [] : [position]));
}

function placeMark(state: RoundState, position: number): RoundState {
  const { turn } = state;
  const cells = state.cells.with(position, turn);
  const next: RoundState = { ...state, cells, turn: turn === "X" ? "O" : "X" };
  if (findWinningLine(cells)) {
    if (state.mode === "friend") return { ...next, status: "won" };
    return turn === "X"
      ? { ...next, status: "won", streak: state.streak + 1 }
      : { ...next, status: "over" };
  }
  return cells.includes(null) ? next : { ...next, status: "draw" };
}

export function playPlayer(state: RoundState, position: number): RoundState {
  const isFree = state.status === "playing" && state.cells[position] === null;
  return isFree && !isComputerTurn(state) ? placeMark(state, position) : state;
}

/** The best result the side to move can force: 1 for a win, 0 for a draw and -1 for a loss. */
function bestOutcome(cells: RoundState["cells"], turn: Mark): number {
  // Only the side that has just moved can have completed a line.
  if (findWinningLine(cells)) return -1;
  const other = turn === "X" ? "O" : "X";
  const outcomes = freeCells(cells).map((cell) => -bestOutcome(cells.with(cell, turn), other));
  return outcomes.length > 0 ? Math.max(...outcomes) : 0;
}

function perfectMoves(cells: RoundState["cells"]): number[] {
  const free = freeCells(cells);
  // Every opening move leads to a draw with perfect play, so there is nothing to search.
  if (free.length === cells.length) return free;
  const outcomes = free.map((cell) => -bestOutcome(cells.with(cell, "O"), "X"));
  const best = Math.max(...outcomes);
  return free.filter((_, index) => outcomes[index] === best);
}

/** Wins if it can, blocks if it must and otherwise guesses, so two threats at once beat it. */
function easyMoves(cells: RoundState["cells"]): number[] {
  const free = freeCells(cells);
  const completing = (mark: Mark) =>
    free.filter((cell) => findWinningLine(cells.with(cell, mark))).slice(0, 1);
  return [completing("O"), completing("X"), free].find((moves) => moves.length > 0) ?? [];
}

/** `roll` is a random number from 0 up to 1 that picks between equally good moves. */
export function playComputer(state: RoundState, roll: number): RoundState {
  if (!isComputerTurn(state)) return state;
  const moves = state.mode === "unbeatable" ? perfectMoves(state.cells) : easyMoves(state.cells);
  return placeMark(state, moves[Math.floor(roll * moves.length)]);
}
