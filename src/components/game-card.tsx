import Link from "next/link";

import { BestScore } from "@/components/best-score";
import type { Game } from "@/games/types";

export function GameCard({ info, Art }: Pick<Game, "info" | "Art">) {
  return (
    <Link
      href={`/games/${info.slug}`}
      className="flex h-full flex-col border-4 border-ink bg-paper shadow-hard transition-[translate,box-shadow] duration-100 hover:translate-1 hover:shadow-hard-sm active:translate-1.5 active:shadow-none"
    >
      <Art />
      <div className="flex flex-1 flex-col gap-2 border-t-4 border-ink p-5">
        <h3 className="text-3xl display">{info.title}</h3>
        <p className="font-medium">{info.tagline}</p>
      </div>
      <p className="flex justify-between border-t-4 border-ink bg-gold px-5 py-3 font-extrabold">
        <span>{info.bestLabel}</span>
        <span className="tabular-nums">
          <BestScore slug={info.slug} />
        </span>
      </p>
    </Link>
  );
}
