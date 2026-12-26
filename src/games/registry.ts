import type { Game } from "@/games/types";

import { Art2048 } from "./2048/2048-art";
import { Game2048 } from "./2048/2048-game";
import { BrickBreakerArt } from "./brick-breaker/brick-breaker-art";
import { BrickBreakerGame } from "./brick-breaker/brick-breaker-game";
import { MemoryArt } from "./memory/memory-art";
import { MemoryGame } from "./memory/memory-game";
import { MinesweeperArt } from "./minesweeper/minesweeper-art";
import { MinesweeperGame } from "./minesweeper/minesweeper-game";
import { SnakeArt } from "./snake/snake-art";
import { SnakeGame } from "./snake/snake-game";
import { TicTacToeArt } from "./tic-tac-toe/tic-tac-toe-art";
import { TicTacToeGame } from "./tic-tac-toe/tic-tac-toe-game";

/** Every game on the site, in display order. Add an entry here to add a game. */
export const GAMES: Game[] = [
  {
    info: {
      slug: "snake",
      title: "Snake",
      tagline: "Eat, grow, and stay off the walls.",
      howToPlay: [
        "Steer with the arrow keys or WASD. On a phone, swipe the board or use the arrows below it.",
        "Each white diamond is one point. It makes you longer and a little faster.",
        "The walls and your own body end the game.",
        "Press P or Escape to pause.",
      ],
      scoreLabel: "Score",
      bestLabel: "Best",
      scoreOrder: "highest",
    },
    Art: SnakeArt,
    Play: SnakeGame,
  },
  {
    info: {
      slug: "memory",
      title: "Memory Match",
      tagline: "Find all eight pairs in as few moves as you can.",
      howToPlay: [
        "Turn over two cards at a time. Matching pairs stay up.",
        "Every two cards you turn count as one move. Fewer moves is better.",
        "Click or tap a card, or move with the arrow keys and press Enter.",
      ],
      scoreLabel: "Moves",
      bestLabel: "Fewest",
      scoreOrder: "lowest",
    },
    Art: MemoryArt,
    Play: MemoryGame,
  },
  {
    info: {
      slug: "2048",
      title: "2048",
      tagline: "Slide the tiles and double your way to 2048.",
      howToPlay: [
        "Slide every tile with the arrow keys or WASD. On a phone, swipe the board or use the arrows below it.",
        "Two tiles with the same number merge into one, and you score its value.",
        "Reach 2048 to win. The game ends when no tile can move.",
      ],
      scoreLabel: "Score",
      bestLabel: "Best",
      scoreOrder: "highest",
    },
    Art: Art2048,
    Play: Game2048,
  },
  {
    info: {
      slug: "tic-tac-toe",
      title: "Tic Tac Toe",
      tagline: "Beat the computer, or hand the phone to a friend.",
      howToPlay: [
        "Get three of your marks in a row. Click or tap a square, or use the arrow keys and Enter.",
        "Beat the Easy computer by making two threats at once. The best you can do against Unbeatable is a draw.",
        "Each win against the computer adds to your streak. A draw keeps it. A loss or a restart ends it.",
        "The two sides take turns to go first.",
      ],
      scoreLabel: "Win streak",
      bestLabel: "Best streak",
      scoreOrder: "highest",
    },
    Art: TicTacToeArt,
    Play: TicTacToeGame,
  },
  {
    info: {
      slug: "minesweeper",
      title: "Minesweeper",
      tagline: "Clear the field without touching a mine.",
      howToPlay: [
        "Open every square that has no mine. Your first square is always safe.",
        "A number shows how many mines touch that square.",
        "Flag a mine with a right click or the F key. On a phone, turn on flag mode and tap.",
        "The clock starts on your first square. The fastest win is your best.",
      ],
      scoreLabel: "Seconds",
      bestLabel: "Fastest",
      scoreOrder: "lowest",
    },
    Art: MinesweeperArt,
    Play: MinesweeperGame,
  },
  {
    info: {
      slug: "brick-breaker",
      title: "Brick Breaker",
      tagline: "Keep the ball up and knock out every brick.",
      howToPlay: [
        "Move the paddle with your mouse, the left and right arrow keys, or A and D. On a phone, drag on the board.",
        "Hit the ball near the paddle's edge to send it off at an angle.",
        "Each brick is one point. Clear them all for a new, faster level.",
        "You have three lives. Press P or Escape to pause.",
      ],
      scoreLabel: "Score",
      bestLabel: "Best",
      scoreOrder: "highest",
    },
    Art: BrickBreakerArt,
    Play: BrickBreakerGame,
  },
];
