import { GameCard } from "@/components/game-card";
import { NameForm } from "@/components/name-form";
import { GAMES } from "@/games/registry";

const GAMES_HEADING_ID = "games";

export default function HomePage() {
  return (
    <main className="flex-1">
      <section className="border-b-4 border-ink bg-gold">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
          <h1 className="text-[clamp(2.5rem,7vw,5rem)] display">
            <span className="block">Pick a game.</span> Beat your best.
          </h1>
          <NameForm nextId={GAMES_HEADING_ID} />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
        <h2
          id={GAMES_HEADING_ID}
          tabIndex={-1}
          className="mb-6 scroll-mt-6 text-3xl display outline-none sm:text-4xl"
        >
          Games
        </h2>
        <ul className="grid gap-8 md:grid-cols-3">
          {GAMES.map(({ info, Art }) => (
            <li key={info.slug}>
              <GameCard info={info} Art={Art} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
