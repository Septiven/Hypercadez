const ROWS = [
  { y: 0.6, look: "fill-gold", columns: [0, 1, 2, 3, 4, 5, 6, 7] },
  { y: 1.6, look: "fill-paper", columns: [0, 1, 2, 4, 5, 6, 7] },
  { y: 2.6, look: "fill-gold", columns: [0, 1, 5, 6, 7] },
];

export function BrickBreakerArt() {
  return (
    <svg viewBox="0 0 16 9" className="block w-full bg-ink" aria-hidden="true">
      {ROWS.map(({ y, look, columns }) =>
        columns.map((column) => (
          <rect
            key={`${y}-${column}`}
            x={column * 2 + 0.06}
            y={y + 0.06}
            width="1.88"
            height=".88"
            className={look}
          />
        )),
      )}
      <circle cx="7.6" cy="5.2" r=".45" className="fill-paper" />
      <path d="M7.5 7.5h4v.7h-4z" className="fill-gold" />
    </svg>
  );
}
