"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/button";
import { CellGrid, type GridCell } from "@/components/cell-grid";
import { GameShell } from "@/components/game-shell";
import type { GameInfo } from "@/games/types";

import { FieldIcon } from "./icons";
import {
  addSecond,
  COLUMNS,
  countFlags,
  countMinesAround,
  createMinefield,
  MINE_COUNT,
  openCell,
  toggleFlag,
  type MinefieldState,
} from "./logic";

const NEW_FIELD = createMinefield();

function showCells({ cells, status }: MinefieldState): GridCell[] {
  return cells.map((cell, position) => {
    if (cell.isMine && (cell.isOpen || status === "over")) {
      return {
        label: "mine",
        className: `border-2 bg-ink ${cell.isOpen ? "text-gold" : "text-paper"}`,
        content: <FieldIcon name="mine" />,
      };
    }
    if (cell.isOpen) {
      const count = countMinesAround(cells, position);
      return {
        label: count === 1 ? "1 mine nearby" : `${count || "no"} mines nearby`,
        className: "border-2 bg-paper text-[6cqw] leading-none font-black",
        content: count || null,
      };
    }
    return {
      label: cell.isFlagged ? "flagged" : "closed",
      className: "border-2 bg-gold",
      content: cell.isFlagged && <FieldIcon name="flag" />,
    };
  });
}

export function MinesweeperGame({ info }: { info: GameInfo }) {
  const [game, setGame] = useState<MinefieldState | null>(null);
  const [isFlagging, setIsFlagging] = useState(false);
  const field = game ?? NEW_FIELD;
  const isClockRunning = field.hasStarted && field.status === "playing";

  useEffect(() => {
    if (!isClockRunning) return;
    const timer = setInterval(() => setGame((current) => current && addSecond(current)), 1000);
    return () => clearInterval(timer);
  }, [isClockRunning]);

  function start() {
    setGame(createMinefield());
    setIsFlagging(false);
  }

  function flag(position: number) {
    setGame((current) => current && toggleFlag(current, position));
  }

  function select(position: number) {
    if (isFlagging) flag(position);
    else if (game) setGame(openCell(game, position, Math.random));
  }

  return (
    <GameShell
      info={info}
      phase={game?.status ?? "ready"}
      score={field.seconds}
      note={`Mines left to flag: ${MINE_COUNT - countFlags(field)}`}
      onStart={start}
      controls={
        <div className="mt-4 flex justify-center">
          <Button
            variant={isFlagging ? "gold" : "paper"}
            aria-pressed={isFlagging}
            onClick={() => setIsFlagging(!isFlagging)}
          >
            Flag mode: {isFlagging ? "on" : "off"}
          </Button>
        </div>
      }
    >
      <CellGrid
        cells={showCells(field)}
        columns={COLUMNS}
        className="bg-ink"
        onSelect={select}
        onFlag={flag}
      />
    </GameShell>
  );
}
