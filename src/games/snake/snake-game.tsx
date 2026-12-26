"use client";

import { useEffect, useState } from "react";

import { DirectionPad } from "@/components/direction-pad";
import { GameShell } from "@/components/game-shell";
import type { GameInfo } from "@/games/types";
import type { Direction } from "@/lib/direction";
import { useDirectionInput } from "@/lib/use-direction-input";
import { usePause } from "@/lib/use-pause";

import { createSnake, stepSnake, tickDelay, turnSnake, type SnakeState } from "./logic";
import { SnakeBoard } from "./snake-board";

export function SnakeGame({ info }: { info: GameInfo }) {
  const [game, setGame] = useState<SnakeState | null>(null);
  const status = game?.status ?? "ready";
  const { isRunning, pause, resume } = usePause(status === "playing");
  const score = game?.score ?? 0;
  const delay = tickDelay(score);

  function start() {
    setGame(createSnake(Math.random()));
    resume();
  }

  function turn(direction: Direction) {
    if (isRunning) setGame((current) => current && turnSnake(current, direction));
  }

  const swipeHandlers = useDirectionInput(isRunning, turn);

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      const roll = Math.random();
      setGame((current) => current && stepSnake(current, roll));
    }, delay);
    return () => clearInterval(timer);
  }, [isRunning, delay]);

  return (
    <GameShell
      info={info}
      phase={status === "playing" && !isRunning ? "paused" : status}
      score={score}
      onStart={start}
      onPause={pause}
      onContinue={resume}
      controls={<DirectionPad onDirection={turn} />}
    >
      <div className="size-full touch-none" {...swipeHandlers}>
        <SnakeBoard game={game} />
      </div>
    </GameShell>
  );
}
