"use client";

import { useEffect, useState, type PointerEvent } from "react";

import { GameShell } from "@/components/game-shell";
import type { GameInfo } from "@/games/types";
import { directionFromKey } from "@/lib/direction";
import { usePause } from "@/lib/use-pause";

import { BreakerBoard } from "./breaker-board";
import { advance, createBreaker, FIELD_SIZE, movePaddle, type BreakerState } from "./logic";

const NEW_GAME = createBreaker();

function steerFromKey(key: string): -1 | 0 | 1 {
  const direction = directionFromKey(key);
  if (direction === "left") return -1;
  return direction === "right" ? 1 : 0;
}

export function BrickBreakerGame({ info }: { info: GameInfo }) {
  const [game, setGame] = useState<BreakerState | null>(null);
  const status = game?.status ?? "ready";
  const { isRunning, pause, resume } = usePause(status === "playing");
  const { score, level, lives } = game ?? NEW_GAME;

  useEffect(() => {
    if (!isRunning) return;
    let steer: -1 | 0 | 1 = 0;
    let previousTime = performance.now();
    let frame = requestAnimationFrame(function tick(time) {
      const seconds = Math.max(0, time - previousTime) / 1000;
      const heldSteer = steer;
      previousTime = time;
      setGame((current) => current && advance(current, heldSteer, seconds));
      frame = requestAnimationFrame(tick);
    });

    const hold = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const pressed = steerFromKey(event.key);
      if (pressed === 0) return;
      event.preventDefault();
      steer = pressed;
    };
    const release = (event: KeyboardEvent) => {
      if (steerFromKey(event.key) === steer) steer = 0;
    };
    window.addEventListener("keydown", hold);
    window.addEventListener("keyup", release);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", hold);
      window.removeEventListener("keyup", release);
    };
  }, [isRunning]);

  function start() {
    setGame(createBreaker());
    resume();
  }

  function followPointer(event: PointerEvent) {
    if (!isRunning) return;
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - left) / width) * FIELD_SIZE;
    setGame((current) => current && movePaddle(current, x));
  }

  return (
    <GameShell
      info={info}
      phase={status === "playing" && !isRunning ? "paused" : status}
      score={score}
      note={`Level ${level}. Lives left: ${lives}`}
      onStart={start}
      onPause={pause}
      onContinue={resume}
    >
      <div
        className="size-full touch-none"
        onPointerDown={followPointer}
        onPointerMove={followPointer}
      >
        <BreakerBoard game={game ?? NEW_GAME} />
      </div>
    </GameShell>
  );
}
