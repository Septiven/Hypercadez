import { CardFace } from "./card-face";

const CARDS = [
  { symbol: "bolt", look: "bg-paper -rotate-6" },
  { symbol: "star", look: "bg-ink text-gold z-10" },
  { symbol: "bolt", look: "bg-paper rotate-6" },
] as const;

export function MemoryArt() {
  return (
    <div className="flex aspect-video items-center justify-center bg-gold" aria-hidden="true">
      {CARDS.map(({ symbol, look }, index) => (
        <div
          key={index}
          className={`-mx-1 grid aspect-3/4 w-1/4 place-items-center border-4 border-ink ${look}`}
        >
          <CardFace symbol={symbol} />
        </div>
      ))}
    </div>
  );
}
