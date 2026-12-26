import type { Mark } from "./logic";
import { MarkShape } from "./mark-shape";

const TILES: { mark: Mark; look: string }[] = [
  { mark: "X", look: "bg-paper" },
  { mark: "O", look: "bg-ink text-gold" },
  { mark: "X", look: "bg-paper" },
];

export function TicTacToeArt() {
  return (
    <div className="flex aspect-video items-center justify-center gap-3 bg-gold" aria-hidden="true">
      {TILES.map(({ mark, look }, index) => (
        <div
          key={index}
          className={`grid aspect-square w-1/4 place-items-center border-4 border-ink ${look}`}
        >
          <MarkShape mark={mark} />
        </div>
      ))}
    </div>
  );
}
