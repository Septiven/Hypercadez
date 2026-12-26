"use client";

import { useEffect, useState } from "react";

import { CellGrid, type GridCell } from "@/components/cell-grid";
import { GameShell } from "@/components/game-shell";
import type { GameInfo } from "@/games/types";

import { CardFace } from "./card-face";
import { createMemory, flipCard, hideMismatch, SYMBOLS, type MemoryState } from "./logic";

const COLUMNS = 4;
const MISMATCH_DELAY_MS = 900;

const FACE_DOWN: GridCell = {
  label: "face down",
  className: "border-4 bg-ink",
  content: <span className="size-1/4 bg-gold" />,
};
const NEW_DECK = Array<GridCell>(SYMBOLS.length * 2).fill(FACE_DOWN);

function showCards({ cards, faceUp }: MemoryState): GridCell[] {
  return cards.map(({ symbol, isMatched }, position) => {
    if (!isMatched && !faceUp.includes(position)) return FACE_DOWN;
    return {
      label: isMatched ? `${symbol}, matched` : symbol,
      className: `border-4 ${isMatched ? "bg-gold" : "bg-paper"}`,
      content: (
        <span className="grid size-full animate-pop place-items-center">
          <CardFace symbol={symbol} />
        </span>
      ),
    };
  });
}

export function MemoryGame({ info }: { info: GameInfo }) {
  const [game, setGame] = useState<MemoryState | null>(null);
  const isMismatch = game?.faceUp.length === 2;

  useEffect(() => {
    if (!isMismatch) return;
    const timer = setTimeout(() => {
      setGame((current) => current && hideMismatch(current));
    }, MISMATCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [isMismatch]);

  return (
    <GameShell
      info={info}
      phase={game?.status ?? "ready"}
      score={game?.moves ?? 0}
      onStart={() => setGame(createMemory(Math.random))}
    >
      <CellGrid
        cells={game ? showCards(game) : NEW_DECK}
        columns={COLUMNS}
        className="gap-2 bg-gold p-2 sm:gap-3 sm:p-3"
        onSelect={(position) => setGame((current) => current && flipCard(current, position))}
      />
    </GameShell>
  );
}
