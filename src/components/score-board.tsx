import { BestScore } from "@/components/best-score";
import type { GameInfo } from "@/games/types";

interface ScoreBoardProps {
  info: GameInfo;
  player: string;
  score: number;
}

export function ScoreBoard({ info, player, score }: ScoreBoardProps) {
  const entries = [
    { label: "Player", value: player, className: "bg-paper" },
    { label: info.scoreLabel, value: score, className: "bg-gold" },
    { label: info.bestLabel, value: <BestScore slug={info.slug} />, className: "bg-paper" },
  ];

  return (
    <dl className="grid grid-cols-[1.4fr_1fr_1fr] divide-x-4 divide-ink border-4 border-ink">
      {entries.map(({ label, value, className }) => (
        <div key={label} className={`min-w-0 px-2.5 py-1.5 ${className}`}>
          <dt className="text-xs font-bold">{label}</dt>
          <dd className="truncate text-lg font-black tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
