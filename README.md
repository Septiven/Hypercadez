# Hypercadez

A small collection of browser games: Snake, Memory Match, 2048, Tic Tac Toe, Minesweeper and Brick Breaker. Type a name, pick a game and beat your best score. It is frontend only. The name and best scores are saved in the browser's localStorage.

Built with Next.js, React, TypeScript and Tailwind CSS.

## Develop

This project uses Node.js 24 and pnpm. With [nvm](https://github.com/nvm-sh/nvm), set them up once:

```bash
nvm install
corepack enable pnpm
```

Then start the site:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

- `public/logo.svg`: the full logo
- `src/app/`: pages, layout, global styles, icons and the share image. `icon.svg` is the logo's compact mark
- `src/components/`: shared interface pieces, including the game shell and the button grid
- `src/config/site.ts`: the site's name and description
- `src/games/`: one folder per game, plus the registry that lists them
- `src/lib/`: storage, player, input and pause helpers

## Add a game

1. Create a folder in `src/games/` with the rules as pure functions in `logic.ts`, their tests in `logic.test.ts`, and a component that renders the game inside `GameShell`.
2. Add an entry to `src/games/registry.ts`. The game picker, the page and the saved best score all come from it.

## Check before committing

```bash
pnpm check
pnpm build
```

`pnpm check` runs ESLint, Prettier, TypeScript, Knip (which finds unused files, exports and packages) and the unit tests. `pnpm format` fixes the formatting.
