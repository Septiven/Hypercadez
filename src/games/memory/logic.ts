export const SYMBOLS = [
  "circle",
  "square",
  "triangle",
  "diamond",
  "star",
  "heart",
  "bolt",
  "cross",
] as const;

export type CardSymbol = (typeof SYMBOLS)[number];

interface Card {
  symbol: CardSymbol;
  isMatched: boolean;
}

export interface MemoryState {
  cards: Card[];
  /** Positions of the unmatched cards now face up: none, one, or a mismatched pair. */
  faceUp: number[];
  moves: number;
  status: "playing" | "won";
}

export function createMemory(random: () => number): MemoryState {
  const cards = [...SYMBOLS, ...SYMBOLS].map((symbol) => ({ symbol, isMatched: false }));
  // Fisher-Yates shuffle
  for (let last = cards.length - 1; last > 0; last--) {
    const pick = Math.floor(random() * (last + 1));
    [cards[last], cards[pick]] = [cards[pick], cards[last]];
  }
  return { cards, faceUp: [], moves: 0, status: "playing" };
}

export function hideMismatch(state: MemoryState): MemoryState {
  return state.faceUp.length === 2 ? { ...state, faceUp: [] } : state;
}

/** Turns a card over. Turning a third card first hides a mismatched pair. */
export function flipCard(state: MemoryState, position: number): MemoryState {
  const card = state.cards[position];
  if (!card || card.isMatched || state.faceUp.includes(position)) return state;

  const [first, second] = state.faceUp;
  if (first === undefined || second !== undefined) return { ...state, faceUp: [position] };

  const moves = state.moves + 1;
  if (state.cards[first].symbol !== card.symbol) {
    return { ...state, moves, faceUp: [first, position] };
  }

  const cards = state.cards.map((other) =>
    other.symbol === card.symbol ? { ...other, isMatched: true } : other,
  );
  const status = cards.every((other) => other.isMatched) ? "won" : "playing";
  return { cards, faceUp: [], moves, status };
}
