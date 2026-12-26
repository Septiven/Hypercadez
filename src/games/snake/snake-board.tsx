import { GRID_SIZE, type SnakeState } from "./logic";

const GAP = 0.06;

export function SnakeBoard({ game }: { game: SnakeState | null }) {
  const head = game?.snake[0];

  return (
    <svg
      viewBox={`0 0 ${GRID_SIZE} ${GRID_SIZE}`}
      role="img"
      aria-label="Snake board"
      className="block size-full bg-ink"
    >
      {game?.snake.map(({ x, y }) => (
        <rect
          key={`${x}-${y}`}
          x={x + GAP}
          y={y + GAP}
          width={1 - GAP * 2}
          height={1 - GAP * 2}
          className="fill-gold"
        />
      ))}
      {head && (
        <path
          d={`M${head.x + 0.22} ${head.y + 0.25}h.2v.5h-.2zM${head.x + 0.58} ${head.y + 0.25}h.2v.5h-.2z`}
          className="fill-ink"
        />
      )}
      {game?.food && (
        <path
          d={`M${game.food.x + 0.5} ${game.food.y + 0.04}l.46.46-.46.46-.46-.46z`}
          className="fill-paper"
        />
      )}
    </svg>
  );
}
