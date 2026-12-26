"use client";

import { useEffect, useState } from "react";

import { CellGrid, type GridCell } from "@/components/cell-grid";
import { GameShell } from "@/components/game-shell";
import type { GameInfo } from "@/games/types";

import {
  COLUMNS,
  findWinningLine,
  isComputerTurn,
  playComputer,
  playPlayer,
  startRound,
  type Mode,
  type RoundState,
} from "./logic";
import { MarkShape } from "./mark-shape";
import { ModePicker } from "./mode-picker";

const COMPUTER_DELAY_MS = 450;
const EMPTY_BOARD = startRound("easy").cells;

function showCells(cells: RoundState["cells"]): GridCell[] {
  const line = findWinningLine(cells);
  return cells.map((mark, position) => ({
    label: mark ?? "empty",
    className: `border-4 ${line?.includes(position) ? "bg-ink text-gold" : "bg-paper text-ink"}`,
    content: mark && (
      <span className="grid size-full animate-pop place-items-center">
        <MarkShape mark={mark} />
      </span>
    ),
  }));
}

function describeTurn(game: RoundState | null, mode: Mode): string {
  if (mode === "friend") {
    return game?.status === "playing" ? `${game.turn} to play` : "X and O share this device";
  }
  return game && isComputerTurn(game) ? "The computer is thinking" : "You are X";
}

export function TicTacToeGame({ info }: { info: GameInfo }) {
  const [mode, setMode] = useState<Mode>("easy");
  const [game, setGame] = useState<RoundState | null>(null);
  const isWaiting = game !== null && isComputerTurn(game);
  const isFriendWin = mode === "friend" && game?.status === "won";

  useEffect(() => {
    if (!isWaiting) return;
    const timer = setTimeout(() => {
      const roll = Math.random();
      setGame((current) => current && playComputer(current, roll));
    }, COMPUTER_DELAY_MS);
    return () => clearTimeout(timer);
  }, [isWaiting]);

  function changeMode(next: Mode) {
    setMode(next);
    setGame(null);
  }

  return (
    <GameShell
      info={info}
      phase={game?.status ?? "ready"}
      // The turn has already passed to the other side by the time a round is won.
      heading={isFriendWin ? `${game.turn === "X" ? "O" : "X"} wins` : undefined}
      score={game?.streak ?? 0}
      note={describeTurn(game, mode)}
      onStart={() => setGame(startRound(mode, game))}
      controls={<ModePicker value={mode} onChange={changeMode} />}
    >
      <CellGrid
        cells={showCells(game?.cells ?? EMPTY_BOARD)}
        columns={COLUMNS}
        className="gap-3 bg-gold p-3"
        onSelect={(position) => setGame((current) => current && playPlayer(current, position))}
      />
    </GameShell>
  );
}
