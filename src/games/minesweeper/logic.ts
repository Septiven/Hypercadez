export const COLUMNS = 9;
export const MINE_COUNT = 10;

const CELL_COUNT = COLUMNS ** 2;

interface MineCell {
  isMine: boolean;
  isOpen: boolean;
  isFlagged: boolean;
}

export interface MinefieldState {
  cells: MineCell[];
  /** The clock starts with the first opened cell, which is also when the mines are laid. */
  hasStarted: boolean;
  seconds: number;
  status: "playing" | "won" | "over";
}

export function createMinefield(): MinefieldState {
  return {
    cells: Array.from({ length: CELL_COUNT }, () => ({
      isMine: false,
      isOpen: false,
      isFlagged: false,
    })),
    hasStarted: false,
    seconds: 0,
    status: "playing",
  };
}

function neighborsOf(position: number): number[] {
  const row = Math.floor(position / COLUMNS);
  const column = position % COLUMNS;
  const neighbors: number[] = [];
  for (let y = Math.max(0, row - 1); y <= Math.min(COLUMNS - 1, row + 1); y++) {
    for (let x = Math.max(0, column - 1); x <= Math.min(COLUMNS - 1, column + 1); x++) {
      if (y !== row || x !== column) neighbors.push(y * COLUMNS + x);
    }
  }
  return neighbors;
}

export function countMinesAround(cells: MineCell[], position: number): number {
  return neighborsOf(position).filter((neighbor) => cells[neighbor].isMine).length;
}

/** Keeps the first cell and its neighbors clear, so the first move always opens some space. */
function layMines(cells: MineCell[], firstPosition: number, random: () => number): MineCell[] {
  const safe = new Set([firstPosition, ...neighborsOf(firstPosition)]);
  const options = cells.flatMap((_, position) => (safe.has(position) ? [] : [position]));
  const mines = new Set<number>();
  while (mines.size < MINE_COUNT) {
    const [mine] = options.splice(Math.floor(random() * options.length), 1);
    mines.add(mine);
  }
  return cells.map((cell, position) => ({ ...cell, isMine: mines.has(position) }));
}

/** Opens a cell and, where no mines are near, everything around it. */
export function openCell(
  state: MinefieldState,
  position: number,
  random: () => number,
): MinefieldState {
  const target = state.cells[position];
  if (state.status !== "playing" || target.isOpen || target.isFlagged) return state;

  const cells = state.hasStarted ? [...state.cells] : layMines(state.cells, position, random);
  // Counting from one means that even an instant win has a time to save.
  const next = { ...state, cells, hasStarted: true, seconds: Math.max(1, state.seconds) };
  if (cells[position].isMine) {
    cells[position] = { ...cells[position], isOpen: true };
    return { ...next, status: "over" };
  }

  const queue = [position];
  for (let current = queue.pop(); current !== undefined; current = queue.pop()) {
    if (cells[current].isOpen || cells[current].isFlagged) continue;
    cells[current] = { ...cells[current], isOpen: true };
    if (countMinesAround(cells, current) === 0) queue.push(...neighborsOf(current));
  }

  const isCleared = cells.every((cell) => cell.isMine || cell.isOpen);
  return isCleared ? { ...next, status: "won" } : next;
}

export function toggleFlag(state: MinefieldState, position: number): MinefieldState {
  const cell = state.cells[position];
  if (state.status !== "playing" || cell.isOpen) return state;
  return { ...state, cells: state.cells.with(position, { ...cell, isFlagged: !cell.isFlagged }) };
}

export function countFlags(state: MinefieldState): number {
  return state.cells.filter((cell) => cell.isFlagged).length;
}

export function addSecond(state: MinefieldState): MinefieldState {
  return { ...state, seconds: state.seconds + 1 };
}
