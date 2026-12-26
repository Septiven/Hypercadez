"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { Button, ButtonLink } from "@/components/button";
import { ScoreBoard } from "@/components/score-board";
import type { GameInfo } from "@/games/types";
import { saveIfBest, useBestScore, usePlayerName } from "@/lib/storage";

type Phase = "ready" | "playing" | "paused" | "won" | "draw" | "over";

const HEADINGS: Record<Phase, string> = {
  ready: "Ready",
  playing: "",
  paused: "Paused",
  won: "You win",
  draw: "Draw",
  over: "Game over",
};

interface GameShellProps {
  info: GameInfo;
  phase: Phase;
  /** Replaces the usual message and score, for a round that is not one player's own result. */
  heading?: string;
  score: number;
  onStart: () => void;
  /** Only for games that run in real time. */
  onPause?: () => void;
  /** Carries on from a pause, or after a win in games that allow it. */
  onContinue?: () => void;
  /** One line under the board, such as the lives left. */
  note?: string;
  /** Extra controls shown under the board. */
  controls?: ReactNode;
  /** The board, which fills a square. */
  children: ReactNode;
}

export function GameShell(props: GameShellProps) {
  const { info, phase, heading, score, onStart, onPause, onContinue } = props;
  const { note, controls, children } = props;
  const player = usePlayerName() || "Player 1";
  const best = useBestScore(info.slug);
  const boardRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);

  const isFinished = phase === "won" || phase === "draw" || phase === "over";
  const canContinue = onContinue && (phase === "paused" || phase === "won");

  // A high score counts as soon as it is reached. A low one counts only once the game is won.
  useEffect(() => {
    if (info.scoreOrder === "highest" || phase === "won") {
      saveIfBest(info.slug, score, info.scoreOrder);
    }
  }, [info, phase, score]);

  function focusBoard() {
    const board = boardRef.current;
    // Boards made of buttons take focus on a button, so the arrow keys work right away.
    const target = board?.querySelector<HTMLElement>('[tabindex="0"]') ?? board;
    target?.focus({ preventScroll: true });
  }

  // Keeps keyboard players in the game: on the board while playing, on the message otherwise.
  useEffect(() => {
    if (phase === "playing") focusBoard();
    else messageRef.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [phase]);

  function handleRestart() {
    onStart();
    focusBoard();
  }

  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 content-start gap-x-12 gap-y-4 px-4 py-4 sm:px-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:grid-rows-[auto_1fr] lg:py-10">
      <div className="flex flex-col gap-3 lg:col-start-2 lg:gap-6">
        <h1 className="text-3xl display lg:text-[2.5rem]">{info.title}</h1>
        <ScoreBoard info={info} player={player} score={score} />
      </div>

      <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <div className="relative mx-auto aspect-square w-full max-w-[max(16rem,calc(100dvh-10rem))] border-4 border-ink shadow-hard">
          <div
            ref={boardRef}
            tabIndex={-1}
            inert={phase !== "playing"}
            className="size-full shadow-none outline-none"
          >
            {children}
          </div>
          {phase !== "playing" && (
            <div className="absolute inset-0 grid place-items-center p-4">
              <div
                ref={messageRef}
                role="group"
                aria-labelledby="message-heading"
                className="flex max-w-full animate-pop flex-col items-center gap-4 border-4 border-ink bg-paper p-5 text-center shadow-hard sm:p-8"
              >
                <h2 id="message-heading" className="text-3xl display wrap-anywhere sm:text-4xl">
                  {heading ?? `${HEADINGS[phase]}, ${player}`}
                </h2>
                {isFinished && !heading && (
                  <p className="text-lg font-bold">
                    {info.scoreLabel}: {score}
                    {score === best && ". That is your best so far."}
                  </p>
                )}
                <div className="flex flex-wrap justify-center gap-3">
                  {canContinue && <Button onClick={onContinue}>Keep playing</Button>}
                  {phase !== "paused" && (
                    <Button variant={canContinue ? "paper" : "gold"} onClick={onStart}>
                      {phase === "ready" ? "Start" : "Play again"}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
        {note && <p className="mt-5 text-center text-lg font-extrabold">{note}</p>}
        {controls}
      </div>

      <div className="mt-2 flex flex-col gap-6 lg:col-start-2">
        <div className="flex flex-wrap gap-3">
          {onPause && (
            <Button onClick={onPause} disabled={phase !== "playing"}>
              Pause
            </Button>
          )}
          <Button variant="paper" onClick={handleRestart} disabled={phase === "ready"}>
            Restart
          </Button>
          <ButtonLink href="/">All games</ButtonLink>
        </div>
        <section aria-labelledby="how-to-play">
          <h2 id="how-to-play" className="mb-2 text-xl font-black">
            How to play
          </h2>
          <ul className="list-[square] space-y-1.5 pl-5 font-medium">
            {info.howToPlay.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
