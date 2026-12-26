import type { ReactNode } from "react";

import { FieldIcon } from "./icons";

const CLOSED = "bg-gold";
const OPEN = "bg-paper";

const CELLS: { look: string; content?: ReactNode }[] = [
  { look: CLOSED },
  { look: CLOSED },
  { look: OPEN, content: 1 },
  { look: OPEN },
  { look: CLOSED, content: <FieldIcon name="flag" /> },
  { look: OPEN, content: 3 },
  { look: "bg-ink text-gold", content: <FieldIcon name="mine" /> },
  { look: OPEN, content: 1 },
];

export function MinesweeperArt() {
  return (
    <div className="@container grid aspect-video grid-cols-4 grid-rows-2 bg-ink" aria-hidden="true">
      {CELLS.map(({ look, content }, index) => (
        <div
          key={index}
          className={`grid place-items-center border-2 border-ink text-[15cqw] leading-none font-black [&>svg]:size-[15cqw] ${look}`}
        >
          {content}
        </div>
      ))}
    </div>
  );
}
