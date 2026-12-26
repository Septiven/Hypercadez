"use client";

import { useState } from "react";

import { DirectionPad } from "@/components/direction-pad";
import { GameShell } from "@/components/game-shell";
import type { GameInfo } from "@/games/types";
import type { Direction } from "@/lib/direction";
import { useDirectionInput } from "@/lib/use-direction-input";

import { createBoard, keepPlaying, moveTiles, type BoardState } from "./logic";
import { TileBoard } from "./tile-board";

export function Game2048({ info }: { info: GameInfo }) {
  const [game, setGame] = useState<BoardState | null>(null);
  const phase = game?.status ?? "ready";

  function move(direction: Direction) {
    const roll = Math.random();
    setGame((current) => current && moveTiles(current, direction, roll));
  }

  const swipeHandlers = useDirectionInput(phase === "playing", move);

  return (
    <GameShell
      info={info}
      phase={phase}
      score={game?.score ?? 0}
      onStart={() => setGame(createBoard(Math.random))}
      onContinue={() => setGame((current) => current && keepPlaying(current))}
      controls={<DirectionPad onDirection={move} />}
    >
      <div className="size-full touch-none" {...swipeHandlers}>
        <TileBoard tiles={game?.tiles ?? []} />
      </div>
    </GameShell>
  );
}
