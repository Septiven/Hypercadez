"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { directionFromKey } from "@/lib/direction";

export interface GridCell {
  /** What a screen reader says after the cell's row and column. */
  label: string;
  className: string;
  content: ReactNode;
}

interface CellGridProps {
  cells: GridCell[];
  columns: number;
  className: string;
  onSelect: (position: number) => void;
  /** Runs on a right click, a long press on some phones, or the F key. */
  onFlag?: (position: number) => void;
}

/** A square board of buttons. Tab enters the board and the arrow keys move around it. */
export function CellGrid({ cells, columns, className, onSelect, onFlag }: CellGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [tabStop, setTabStop] = useState(0);
  const tracks = (count: number) => `repeat(${count}, minmax(0, 1fr))`;

  function handleKeyDown(event: KeyboardEvent, position: number) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (onFlag && event.key.toLowerCase() === "f") return onFlag(position);

    const direction = directionFromKey(event.key);
    if (!direction) return;
    event.preventDefault();
    const step = { up: -columns, down: columns, left: -1, right: 1 }[direction];
    const next = (position + step + cells.length) % cells.length;
    gridRef.current?.querySelectorAll("button")[next].focus();
  }

  return (
    <div
      ref={gridRef}
      className={`@container grid size-full ${className}`}
      style={{
        gridTemplateColumns: tracks(columns),
        gridTemplateRows: tracks(cells.length / columns),
      }}
    >
      {cells.map((cell, position) => (
        <button
          key={position}
          type="button"
          tabIndex={position === tabStop ? 0 : -1}
          aria-label={`Row ${Math.floor(position / columns) + 1}, column ${(position % columns) + 1}, ${cell.label}`}
          onFocus={() => setTabStop(position)}
          onClick={() => onSelect(position)}
          onContextMenu={
            onFlag &&
            ((event) => {
              event.preventDefault();
              onFlag(position);
            })
          }
          onKeyDown={(event) => handleKeyDown(event, position)}
          className={`relative grid cursor-pointer touch-manipulation place-items-center border-ink outline-offset-0 select-none focus-visible:z-10 focus-visible:inset-ring-3 focus-visible:inset-ring-paper ${cell.className}`}
        >
          {cell.content}
        </button>
      ))}
    </div>
  );
}
