const BODY = ["2 6", "3 6", "4 6", "4 5", "4 4", "5 4", "6 4", "7 4", "7 3", "7 2", "8 2", "9 2"];

export function SnakeArt() {
  return (
    <svg viewBox="0 0 16 9" className="block w-full bg-ink" aria-hidden="true">
      {BODY.map((cell) => {
        const [x, y] = cell.split(" ").map(Number);
        return (
          <rect key={cell} x={x + 0.05} y={y + 0.05} width=".9" height=".9" className="fill-gold" />
        );
      })}
      <path d="M9.22 2.25h.2v.5h-.2zM9.58 2.25h.2v.5h-.2z" className="fill-ink" />
      <path d="M12.5 2l.5.5-.5.5-.5-.5z" className="fill-paper" />
    </svg>
  );
}
