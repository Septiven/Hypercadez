import type { CardSymbol } from "./logic";

const PATHS: Record<CardSymbol, string> = {
  circle: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z",
  square: "M3 3h18v18H3z",
  triangle: "M12 2 23 21H1z",
  diamond: "M12 1 21 12 12 23 3 12z",
  star: "m12 1 3.2 7.4 8 .7-6 5.3 1.8 7.9-7-4.2-7 4.2 1.8-7.9-6-5.3 8-.7z",
  heart: "M12 22 2 12a6 6 0 0 1 10-7 6 6 0 0 1 10 7z",
  bolt: "M14 1 3 14h7l-2 9 13-14h-8z",
  cross: "M8 2h8v6h6v8h-6v6H8v-6H2V8h6z",
};

export function CardFace({ symbol }: { symbol: CardSymbol }) {
  return (
    <svg viewBox="0 0 24 24" className="size-3/5 fill-current" aria-hidden="true">
      <path d={PATHS[symbol]} />
    </svg>
  );
}
