const TILES = [
  { value: 2, look: "bg-paper" },
  { value: 0, look: "bg-gold" },
  { value: 4, look: "bg-paper" },
  { value: 8, look: "bg-ink text-gold" },
];

export function Art2048() {
  return (
    <div
      className="@container flex aspect-video items-center justify-center bg-paper"
      aria-hidden="true"
    >
      <div className="grid grid-cols-4 border-y-4 border-ink">
        {TILES.map(({ value, look }) => (
          <div
            key={value}
            className={`grid h-[40cqw] w-[25cqw] place-items-center border-ink text-[24cqw] display not-last:border-r-4 ${look}`}
          >
            {value}
          </div>
        ))}
      </div>
    </div>
  );
}
