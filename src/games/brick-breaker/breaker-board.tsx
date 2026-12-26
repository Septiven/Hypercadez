import { memo } from "react";

import { BALL_RADIUS, BRICK, FIELD_SIZE, PADDLE, type BreakerState } from "./logic";

const GAP = 0.4;

/** Only redrawn when a brick goes, not on every frame. */
const Bricks = memo(function Bricks({ bricks }: Pick<BreakerState, "bricks">) {
  return bricks.map(({ row, column }) => (
    <rect
      key={`${row}-${column}`}
      x={column * BRICK.width + GAP}
      y={BRICK.top + row * BRICK.height + GAP}
      width={BRICK.width - GAP * 2}
      height={BRICK.height - GAP * 2}
      className={row % 2 === 0 ? "fill-gold" : "fill-paper"}
    />
  ));
});

export function BreakerBoard({ game }: { game: BreakerState }) {
  return (
    <svg
      viewBox={`0 0 ${FIELD_SIZE} ${FIELD_SIZE}`}
      role="img"
      aria-label="Brick Breaker field"
      className="block size-full bg-ink"
    >
      <Bricks bricks={game.bricks} />
      <rect
        x={game.paddleX - PADDLE.width / 2}
        y={PADDLE.y}
        width={PADDLE.width}
        height={PADDLE.height}
        className="fill-gold"
      />
      <circle cx={game.ball.x} cy={game.ball.y} r={BALL_RADIUS} className="fill-paper" />
    </svg>
  );
}
