import { BOARD_SIZE, type Tile } from "./logic";

/** One look per doubling, from 2 up. Tiles past 2048 keep the last one. */
const TILE_LOOKS = [
  "bg-paper text-ink",
  "bg-paper text-ink inset-ring-6 inset-ring-gold",
  "bg-gold text-ink",
  "bg-gold text-ink inset-ring-6 inset-ring-paper",
  "bg-gold text-ink inset-ring-6 inset-ring-ink",
  "bg-ink text-paper",
  "bg-ink text-paper inset-ring-6 inset-ring-paper",
  "bg-ink text-gold",
  "bg-ink text-gold inset-ring-6 inset-ring-gold",
  "bg-ink text-gold inset-ring-6 inset-ring-paper",
  "bg-gold text-ink inset-ring-12 inset-ring-ink",
];

function tileLook(value: number) {
  return TILE_LOOKS[Math.min(Math.log2(value), TILE_LOOKS.length) - 1];
}

function textSize(value: number) {
  const digits = String(value).length;
  if (digits <= 2) return "text-[13cqw]";
  return digits === 3 ? "text-[9cqw]" : "text-[6.5cqw]";
}

function describe(tiles: Tile[]) {
  const values = Array.from({ length: BOARD_SIZE }, (_, row) =>
    Array.from(
      { length: BOARD_SIZE },
      (_, column) =>
        tiles.find((tile) => tile.row === row && tile.column === column)?.value ?? "empty",
    ).join(", "),
  );
  return `2048 board. ${values.map((row, index) => `Row ${index + 1}: ${row}.`).join(" ")}`;
}

export function TileBoard({ tiles }: { tiles: Tile[] }) {
  // A stable order keeps React from moving elements, which would cut off the slide.
  const ordered = tiles.toSorted((a, b) => a.id - b.id);

  return (
    <div role="img" aria-label={describe(tiles)} className="@container size-full bg-gold p-1">
      <div className="relative size-full">
        <div className="absolute inset-0 grid grid-cols-4 grid-rows-4">
          {Array.from({ length: BOARD_SIZE ** 2 }, (_, cell) => (
            <div key={cell} className="p-1">
              <div className="size-full border-4 border-dashed border-ink" />
            </div>
          ))}
        </div>
        {ordered.map(({ id, value, row, column }) => (
          <div
            key={id}
            className="absolute size-1/4 p-1 transition-transform duration-100"
            style={{ transform: `translate(${column * 100}%, ${row * 100}%)` }}
          >
            <div
              key={value}
              className={`grid size-full animate-pop place-items-center border-4 border-ink leading-none font-black tabular-nums ${tileLook(value)} ${textSize(value)}`}
            >
              {value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
